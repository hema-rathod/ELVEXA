from pydantic import BaseModel, Field


class URLCheckRequest(BaseModel):
    url: str = Field(
        min_length=4,
        max_length=2048,
        description="The URL to analyze"
    )


class URLCheckResponse(BaseModel):
    url: str
    risk_score: int
    risk_level: str
    is_suspicious: bool
    detected_issues: list[str]
    recommendations: list[str]
    analysis_type: str