import os
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "Muziki-mzooka API"
    DATABASE_URL: str = os.getenv("DATABASE_URL", "postgresql+psycopg2://postgres:postgres@localhost:5432/muziki_mzooka")
    SECRET_KEY: str = os.getenv("SECRET_KEY", "supersecretkey_replace_this_in_production_1234567890!")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 1 day

    # AWS S3 Settings
    AWS_ACCESS_KEY_ID: str = os.getenv("AWS_ACCESS_KEY_ID", "")
    AWS_SECRET_ACCESS_KEY: str = os.getenv("AWS_SECRET_ACCESS_KEY", "")
    AWS_S3_BUCKET_NAME: str = os.getenv("AWS_S3_BUCKET_NAME", "muziki-mzooka-storage")
    AWS_S3_REGION_NAME: str = os.getenv("AWS_S3_REGION_NAME", "us-east-1")

    # Platform rates
    BOOKING_COMMISSION_PERCENT: float = 11.5
    BOOKING_PLATFORM_FEE_SINGLE: float = 3.0
    BOOKING_PLATFORM_FEE_RECURRING_WEEKLY: float = 2.0

    model_config = SettingsConfigDict(case_sensitive=True, env_file=".env")

settings = Settings()
