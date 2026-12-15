from datetime import datetime

from pydantic import BaseModel, ConfigDict


class DashboardProfile(BaseModel):
    id: int
    full_name: str
    email: str
    is_active: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class DashboardRecentAttempt(BaseModel):
    id: int
    category: str
    difficulty: str
    score: int
    total_questions: int
    percentage: float
    created_at: datetime


class CategoryPerformance(BaseModel):
    category: str
    attempts: int
    total_correct: int
    total_questions: int
    average_score_percentage: float


class DashboardResponse(BaseModel):
    user: DashboardProfile

    total_attempts: int
    total_questions_answered: int
    total_correct_answers: int
    average_score_percentage: float

    recent_attempts: list[DashboardRecentAttempt]
    category_performance: list[CategoryPerformance]