import json
import logging
from typing import Any, Literal, TypedDict

from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
from langgraph.graph import END, StateGraph

from .config import Settings
from .vector_store import BlogVectorStore

logger = logging.getLogger("rezi-ai.graph")


class BlogAgentState(TypedDict):
    slug: str
    post_title: str
    question: str
    mode: str
    history: list[dict[str, str]]
    intent: str
    search_query: str
    retrieved_chunks: list[dict[str, Any]]
    used_cross_blog: bool
    answer: str
    follow_ups: list[str]


def build_blog_rag_graph(settings: Settings, store: BlogVectorStore):
    def _llm(temperature: float = 0.2) -> ChatOpenAI:
        if not settings.openai_api_key:
            raise RuntimeError(
                "OPENAI_API_KEY is not configured yet on rezi-portfolio-ai."
            )
        return ChatOpenAI(
            model=settings.openai_chat_model,
            api_key=settings.openai_api_key,
            temperature=temperature,
        )

    # Node 1: Intent Classification & Standalone Query Rewriting
    def rewrite_and_classify(state: BlogAgentState) -> dict[str, Any]:
        recent_history = "\n".join(
            f"{m.get('role', 'user').upper()}: {m.get('content', '')[:300]}"
            for m in state.get("history", [])[-4:]
        )
        prompt = (
            "You are a query router for Rezi Karanadze's engineering blog RAG assistant.\n"
            f"Current article title: {state['post_title']} (slug: {state['slug']})\n"
            f"Recent conversation:\n{recent_history or '(none)'}\n\n"
            f"User question: {state['question']}\n\n"
            "Return STRICT JSON with keys:\n"
            '- "intent": one of "article_qa", "code_walkthrough", "summary", "cross_blog"\n'
            '- "search_query": a crisp standalone semantic search query (max 25 words)\n'
        )
        try:
            resp = _llm(temperature=0.0).invoke(
                [
                    SystemMessage(content="Output valid JSON only. No markdown fences."),
                    HumanMessage(content=prompt),
                ]
            )
            parsed = json.loads(str(resp.content).strip())
            intent = parsed.get("intent", "article_qa")
            if intent not in {
                "article_qa",
                "code_walkthrough",
                "summary",
                "cross_blog",
            }:
                intent = "article_qa"
            search_query = str(parsed.get("search_query") or state["question"]).strip()
        except Exception as exc:
            logger.warning("Query rewrite fallback: %s", exc)
            intent = "article_qa"
            search_query = state["question"]

        return {"intent": intent, "search_query": search_query}

    # Node 2: Primary Qdrant Vector Retrieval (scoped to current blog post)
    def retrieve_article_vectors(state: BlogAgentState) -> dict[str, Any]:
        limit = 6 if state["intent"] in {"summary", "code_walkthrough"} else 4
        chunks = store.search(
            state["search_query"],
            slug=state["slug"],
            limit=limit,
        )
        return {"retrieved_chunks": chunks, "used_cross_blog": False}

    # Conditional Router: Self-grade retrieval relevance & decide whether to expand across all blog posts
    def route_after_retrieval(
        state: BlogAgentState,
    ) -> Literal["expand_cross_blog", "synthesize"]:
        chunks = state.get("retrieved_chunks", [])
        top_score = chunks[0]["score"] if chunks else 0.0
        if state["intent"] == "cross_blog" or len(chunks) < 2 or top_score < 0.34:
            return "expand_cross_blog"
        return "synthesize"

    # Node 3: Cross-Blog Vector Expansion (searches Rezi's entire knowledge base in Qdrant)
    def expand_cross_blog(state: BlogAgentState) -> dict[str, Any]:
        extra = store.search(state["search_query"], slug=None, limit=4)
        existing_keys = {
            (c["slug"], c["section"], c["snippet"][:40])
            for c in state.get("retrieved_chunks", [])
        }
        merged = list(state.get("retrieved_chunks", []))
        for item in extra:
            key = (item["slug"], item["section"], item["snippet"][:40])
            if key not in existing_keys:
                merged.append(item)
                existing_keys.add(key)
        return {"retrieved_chunks": merged[:6], "used_cross_blog": True}

    # Node 4: Grounded Synthesis with Citations & Smart Follow-up Questions
    def synthesize_answer(state: BlogAgentState) -> dict[str, Any]:
        chunks = state.get("retrieved_chunks", [])
        context_blocks = []
        for idx, c in enumerate(chunks, 1):
            context_blocks.append(
                f"[Source {idx} | Post: {c['title']} | Section: {c['section']} | Score: {c['score']}]\n{c['text']}"
            )
        context_str = "\n\n---\n\n".join(context_blocks) or "(No indexed chunks found.)"

        history_str = "\n".join(
            f"{m.get('role', 'user').upper()}: {m.get('content', '')[:400]}"
            for m in state.get("history", [])[-6:]
        )

        mode = state.get("mode", "concise")
        length_rule = (
            "STRICT BREVITY: Keep answers super crisp and scannable — max 90-130 words (2-4 short bullets or 1 tight paragraph + a tiny code snippet only if directly helpful). No fluff, no preamble."
            if mode == "concise"
            else "Provide a clear, structured deep-dive (up to ~260 words) with concise headings, practical examples, and trade-offs."
        )

        system_prompt = (
            "You are Rezi's AI Engineering Assistant embedded inside Rezi Karanadze's technical blog.\n"
            "Rezi is a Senior Full-Stack & Forward Deployed Engineer (7+ years, TypeScript, Rust, React/Next/SvelteKit).\n"
            "Rules:\n"
            f"1. {length_rule}\n"
            "2. Ground your answer primarily in the retrieved Qdrant context below. Be practical and senior-level.\n"
            "3. Use clean Markdown (inline `code`, bold highlights, short bullets; avoid repeating the question).\n"
            "4. Match the user's language (English, Georgian, or Spanish) if they ask in that language.\n"
            "5. Never fabricate claims about the article that aren't in the context.\n"
            "6. Return STRICT JSON with keys:\n"
            '   - "answer": string (Markdown response)\n'
            '   - "follow_ups": array of 3 crisp follow-up questions (each <= 8 words)\n'
        )

        user_prompt = (
            f"Current Article: {state['post_title']}\n"
            f"Detected Intent: {state['intent']}\n"
            f"Conversation History:\n{history_str or '(new conversation)'}\n\n"
            f"Retrieved Context from Qdrant Vector DB:\n{context_str}\n\n"
            f"User Question: {state['question']}"
        )

        resp = _llm(temperature=0.25).invoke(
            [SystemMessage(content=system_prompt), HumanMessage(content=user_prompt)]
        )
        raw = str(resp.content).strip()
        # Strip accidental markdown json fences if model adds them
        if raw.startswith("```"):
            raw = raw.strip("`").lstrip("json").strip()

        try:
            parsed = json.loads(raw)
            answer = str(parsed.get("answer") or raw)
            follow_ups = [str(q) for q in parsed.get("follow_ups", [])[:3]]
        except Exception:
            answer = raw
            follow_ups = [
                "Can you show a practical code example?",
                "What mistakes should I avoid in production?",
                "Summarize this into a 3-bullet checklist",
            ]

        return {"answer": answer, "follow_ups": follow_ups}

    workflow = StateGraph(BlogAgentState)
    workflow.add_node("rewrite_and_classify", rewrite_and_classify)
    workflow.add_node("retrieve_article_vectors", retrieve_article_vectors)
    workflow.add_node("expand_cross_blog", expand_cross_blog)
    workflow.add_node("synthesize", synthesize_answer)

    workflow.set_entry_point("rewrite_and_classify")
    workflow.add_edge("rewrite_and_classify", "retrieve_article_vectors")
    workflow.add_conditional_edges(
        "retrieve_article_vectors",
        route_after_retrieval,
        {
            "expand_cross_blog": "expand_cross_blog",
            "synthesize": "synthesize",
        },
    )
    workflow.add_edge("expand_cross_blog", "synthesize")
    workflow.add_edge("synthesize", END)

    return workflow.compile()
