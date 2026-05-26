from functools import lru_cache
from pathlib import Path

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "MedTwin AI"
    app_env: str = Field(default="development", alias="APP_ENV")
    secret_key: str = Field(default="dev-only-secret", alias="SECRET_KEY")
    database_url: str = Field(default="sqlite:///./medtwin.sqlite3", alias="DATABASE_URL")
    access_token_expire_minutes: int = 60 * 12
    algorithm: str = "HS256"
    openai_api_key: str | None = Field(default=None, alias="OPENAI_API_KEY")
    openai_model: str = Field(default="gpt-4.1-mini", alias="OPENAI_MODEL")
    frontend_origin: str = Field(default="http://localhost:5173", alias="FRONTEND_ORIGIN")
    artifacts_dir: Path = Path("artifacts")

    model_config = SettingsConfigDict(env_file=".env", extra="ignore", populate_by_name=True)


@lru_cache
def get_settings() -> Settings:
    settings = Settings()
    settings.artifacts_dir.mkdir(parents=True, exist_ok=True)
    return settings


settings = get_settings()

