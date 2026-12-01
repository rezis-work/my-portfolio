import logging
from typing import Literal

from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from .config import get_settings
from .graph import build_blog_rag_graph
from .vector_store import BlogVectorStore

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("rezi-ai")

settings = get_settings()
store = BlogVectorStore(settings)
rag_graph = build_blog_rag_graph(settings, store)

app = FastAPI(
    title="Rezi Blog AI Service (LangChain + LangGraph + Qdrant)",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(..., min_length=1, max_length=2500)


class ChatRequest(BaseModel):
    slug: str = Field(..., min_length=1, max_length=200)
    post_title: str = Field(default="", max_length=300)
    question: str = Field(..., min_length=2, max_length=1200)
    mode: Literal["concise", "detailed"] = "concise"
    history: list[ChatMessage] = Field(default_factory=list, max_length=12)


class SourceChunk(BaseModel):
    slug: str
    title: str
    section: str
    snippet: str
    score: float


class ChatResponse(BaseModel):
    answer: str
    intent: str
    used_cross_blog: bool
    sources: list[SourceChunk]
    follow_ups: list[str]


class IndexPostRequest(BaseModel):
    slug: str
    title: str
    excerpt: str
    content_md: str
    category: str = "Engineering"
    tags: list[str] = Field(default_factory=list)


def _verify_internal_token(token: str | None) -> None:
    if settings.internal_auth_token and token != settings.internal_auth_token:
        raise HTTPException(status_code=401, detail="Unauthorized internal request.")


@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "rezi-portfolio-ai",
        "stack": ["LangChain", "LangGraph", "Qdrant", "OpenAI"],
        "qdrant_connected": store.is_healthy(),
        "openai_configured": bool(settings.openai_api_key),
    }


@app.post("/api/ai/chat", response_model=ChatResponse)
def chat_with_blog(req: ChatRequest):
    if not settings.openai_api_key:
        raise HTTPException(
            status_code=503,
            detail="OPENAI_API_KEY is not configured yet on rezi-portfolio-ai. Set it via: fly secrets set OPENAI_API_KEY=sk-... -a rezi-portfolio-ai",
        )

    try:
        resolved_title = store.ensure_post_indexed(req.slug) or req.post_title or req.slug
        result = rag_graph.invoke(
            {
                "slug": req.slug,
                "post_title": resolved_title,
                "question": req.question.strip(),
                "mode": req.mode,
                "history": [m.model_dump() for m in req.history],
                "intent": "article_qa",
                "search_query": req.question.strip(),
                "retrieved_chunks": [],
                "used_cross_blog": False,
                "answer": "",
                "follow_ups": [],
            }
        )
    except HTTPException:
        raise
    except Exception as exc:
        logger.exception("LangGraph chat error")
        raise HTTPException(status_code=500, detail=f"AI pipeline error: {exc}")

    sources = [
        SourceChunk(
            slug=c["slug"],
            title=c["title"],
            section=c["section"],
            snippet=c["snippet"],
            score=c["score"],
        )
        for c in result.get("retrieved_chunks", [])[:4]
    ]

    return ChatResponse(
        answer=result.get("answer", ""),
        intent=result.get("intent", "article_qa"),
        used_cross_blog=bool(result.get("used_cross_blog", False)),
        sources=sources,
        follow_ups=result.get("follow_ups", []),
    )


@app.post("/api/ai/index")
def index_single_post(
    req: IndexPostRequest,
    x_internal_token: str | None = Header(default=None),
):
    _verify_internal_token(x_internal_token)
    if not settings.openai_api_key:
        return {"indexed": False, "reason": "OPENAI_API_KEY not configured yet"}
    count = store.index_post(
        slug=req.slug,
        title=req.title,
        excerpt=req.excerpt,
        content_md=req.content_md,
        category=req.category,
        tags=req.tags,
    )
    return {"indexed": True, "slug": req.slug, "chunks": count}


@app.post("/api/ai/reindex-all")
def reindex_all(x_internal_token: str | None = Header(default=None)):
    _verify_internal_token(x_internal_token)
    if not settings.openai_api_key:
        raise HTTPException(status_code=503, detail="OPENAI_API_KEY is not configured.")
    return store.reindex_all_from_db()


@app.delete("/api/ai/posts/{slug}")
def delete_post_vectors(
    slug: str,
    x_internal_token: str | None = Header(default=None),
):
    _verify_internal_token(x_internal_token)
    store.delete_post(slug)
    return {"deleted": True, "slug": slug}
