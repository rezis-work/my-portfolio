import logging
import re
import uuid
from typing import Any

import psycopg
from langchain_openai import OpenAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter
from qdrant_client import QdrantClient
from qdrant_client.http import models as qmodels

from .config import Settings

logger = logging.getLogger("rezi-ai.vector")

VECTOR_SIZE = 1536  # text-embedding-3-small


class BlogVectorStore:
    def __init__(self, settings: Settings):
        self.settings = settings
        self.client = QdrantClient(url=settings.qdrant_url, timeout=15.0)
        self.splitter = RecursiveCharacterTextSplitter(
            chunk_size=750,
            chunk_overlap=130,
            separators=["\n## ", "\n### ", "\n```", "\n\n", "\n", " "],
        )

    def _embeddings(self) -> OpenAIEmbeddings:
        if not self.settings.openai_api_key:
            raise RuntimeError(
                "OPENAI_API_KEY is not configured yet on rezi-portfolio-ai."
            )
        return OpenAIEmbeddings(
            model=self.settings.openai_embed_model,
            api_key=self.settings.openai_api_key,
        )

    def ensure_collection(self) -> None:
        collections = self.client.get_collections().collections
        exists = any(c.name == self.settings.qdrant_collection for c in collections)
        if not exists:
            self.client.create_collection(
                collection_name=self.settings.qdrant_collection,
                vectors_config=qmodels.VectorParams(
                    size=VECTOR_SIZE, distance=qmodels.Distance.COSINE
                ),
            )
            self.client.create_payload_index(
                collection_name=self.settings.qdrant_collection,
                field_name="slug",
                field_schema=qmodels.PayloadSchemaType.KEYWORD,
            )
            logger.info("Created Qdrant collection %s", self.settings.qdrant_collection)

    def is_healthy(self) -> bool:
        try:
            self.client.get_collections()
            return True
        except Exception as exc:
            logger.warning("Qdrant health check failed: %s", exc)
            return False

    def delete_post(self, slug: str) -> None:
        self.ensure_collection()
        self.client.delete(
            collection_name=self.settings.qdrant_collection,
            points_selector=qmodels.FilterSelector(
                filter=qmodels.Filter(
                    must=[
                        qmodels.FieldCondition(
                            key="slug", match=qmodels.MatchValue(value=slug)
                        )
                    ]
                )
            ),
        )

    def _extract_section_heading(self, text: str, fallback: str) -> str:
        match = re.search(r"^#{1,3}\s+(.+)$", text.strip(), re.MULTILINE)
        return match.group(1).strip() if match else fallback

    def index_post(
        self,
        *,
        slug: str,
        title: str,
        excerpt: str,
        content_md: str,
        category: str = "Engineering",
        tags: list[str] | None = None,
    ) -> int:
        self.ensure_collection()
        self.delete_post(slug)

        full_doc = f"# {title}\n\n{excerpt}\n\n{content_md}".strip()
        raw_chunks = self.splitter.split_text(full_doc)
        if not raw_chunks:
            return 0

        embedder = self._embeddings()
        vectors = embedder.embed_documents(raw_chunks)

        points: list[qmodels.PointStruct] = []
        current_section = title
        for idx, (chunk, vec) in enumerate(zip(raw_chunks, vectors)):
            current_section = self._extract_section_heading(chunk, current_section)
            point_id = str(uuid.uuid5(uuid.NAMESPACE_URL, f"{slug}::{idx}"))
            points.append(
                qmodels.PointStruct(
                    id=point_id,
                    vector=vec,
                    payload={
                        "slug": slug,
                        "title": title,
                        "category": category,
                        "tags": tags or [],
                        "section": current_section,
                        "chunk_index": idx,
                        "text": chunk,
                    },
                )
            )

        self.client.upsert(
            collection_name=self.settings.qdrant_collection,
            points=points,
        )
        logger.info("Indexed %d chunks for post '%s' into Qdrant", len(points), slug)
        return len(points)

    def has_chunks_for_slug(self, slug: str) -> bool:
        self.ensure_collection()
        res = self.client.count(
            collection_name=self.settings.qdrant_collection,
            count_filter=qmodels.Filter(
                must=[
                    qmodels.FieldCondition(
                        key="slug", match=qmodels.MatchValue(value=slug)
                    )
                ]
            ),
            exact=True,
        )
        return res.count > 0

    def fetch_post_from_db(self, slug: str) -> dict[str, Any] | None:
        if not self.settings.database_url:
            return None
        with psycopg.connect(self.settings.database_url) as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT slug, title, excerpt, content_md, category, tags
                    FROM posts
                    WHERE slug = %s AND status = 'published'
                    LIMIT 1
                    """,
                    (slug,),
                )
                row = cur.fetchone()
                if not row:
                    return None
                return {
                    "slug": row[0],
                    "title": row[1],
                    "excerpt": row[2],
                    "content_md": row[3],
                    "category": row[4],
                    "tags": list(row[5] or []),
                }

    def ensure_post_indexed(self, slug: str) -> str | None:
        """Ensures a blog post exists in Qdrant, auto-indexing from Postgres on first chat."""
        post = self.fetch_post_from_db(slug)
        if self.has_chunks_for_slug(slug):
            return post["title"] if post else slug
        if not post:
            return None
        self.index_post(**post)
        return post["title"]

    def reindex_all_from_db(self) -> dict[str, Any]:
        if not self.settings.database_url:
            raise RuntimeError("DATABASE_URL is not configured.")
        self.ensure_collection()
        indexed_posts = 0
        total_chunks = 0
        with psycopg.connect(self.settings.database_url) as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT slug, title, excerpt, content_md, category, tags
                    FROM posts
                    WHERE status = 'published'
                    ORDER BY created_at DESC
                    """
                )
                rows = cur.fetchall()
                for row in rows:
                    chunks = self.index_post(
                        slug=row[0],
                        title=row[1],
                        excerpt=row[2],
                        content_md=row[3],
                        category=row[4],
                        tags=list(row[5] or []),
                    )
                    indexed_posts += 1
                    total_chunks += chunks
        return {"indexed_posts": indexed_posts, "total_chunks": total_chunks}

    def search(
        self,
        query: str,
        *,
        slug: str | None = None,
        limit: int = 5,
    ) -> list[dict[str, Any]]:
        self.ensure_collection()
        embedder = self._embeddings()
        query_vec = embedder.embed_query(query)

        q_filter = None
        if slug:
            q_filter = qmodels.Filter(
                must=[
                    qmodels.FieldCondition(
                        key="slug", match=qmodels.MatchValue(value=slug)
                    )
                ]
            )

        hits = self.client.query_points(
            collection_name=self.settings.qdrant_collection,
            query=query_vec,
            query_filter=q_filter,
            limit=limit,
            with_payload=True,
        ).points

        results: list[dict[str, Any]] = []
        for h in hits:
            payload = h.payload or {}
            text = str(payload.get("text", ""))
            results.append(
                {
                    "slug": str(payload.get("slug", "")),
                    "title": str(payload.get("title", "")),
                    "section": str(payload.get("section", "")),
                    "category": str(payload.get("category", "")),
                    "text": text,
                    "snippet": text[:200].replace("\n", " ").strip(),
                    "score": round(float(h.score), 3),
                }
            )
        return results
