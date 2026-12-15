from datetime import datetime

from pydantic import BaseModel, Field, ConfigDict, model_validator


class QuizAttemptCreate(BaseModel):
    category: str = Field(min_length=2, max_length=100)
    difficulty: str = Field(min_length=2, max_length=50)

    score: int = Field(ge=0)
    total_questions: int = Field(gt=0)

    @model_validator(mode="after")
    def validate_score(self):
        if self.score > self.total_questions:
            raise ValueError(
                "Score cannot exceed total questions."
            )
        return self


class QuizAttemptResponse(BaseModel):
    id: int
    user_id: int
    category: str
    difficulty: str
    score: int
    total_questions: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class QuizStatsResponse(BaseModel):
    total_attempts: int
    total_questions_answered: int
    total_correct_answers: int
    average_score_percentage: float