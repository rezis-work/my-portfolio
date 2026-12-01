import os
from dataclasses import dataclass
from dotenv import load_dotenv

load_dotenv()


@dataclass(frozen=True)
class Settings:
    port: int
    openai_api_key: str
    openai_chat_model: str
    openai_embed_model: str
    qdrant_url: str
    qdrant_collection: str
    database_url: str
    internal_auth_token: str
    allowed_origins: list[str]


def get_settings() -> Settings:
    origins_raw = os.getenv(
        "ALLOWED_ORIGINS",
        "https://rezis-portfolio.vercel.app,https://rezis-portfolio-rezis-work.vercel.app,https://rezis-portfolio-git-master-rezis-work.vercel.app,http://localhost:3000",
    )
    return Settings(
        port=int(os.getenv("PORT", "8000")),
        openai_api_key=os.getenv("OPENAI_API_KEY", "").strip(),
        openai_chat_model=os.getenv("OPENAI_CHAT_MODEL", "gpt-4o-mini").strip(),
        openai_embed_model=os.getenv(
            "OPENAI_EMBED_MODEL", "text-embedding-3-small"
        ).strip(),
        qdrant_url=os.getenv(
            "QDRANT_URL", "http://rezi-portfolio-qdrant.internal:6333"
        ).strip(),
        qdrant_collection=os.getenv("QDRANT_COLLECTION", "rezi_blog_chunks").strip(),
        database_url=os.getenv("DATABASE_URL", "").strip(),
        internal_auth_token=os.getenv("INTERNAL_AUTH_TOKEN", "").strip(),
        allowed_origins=[o.strip() for o in origins_raw.split(",") if o.strip()],
    )
