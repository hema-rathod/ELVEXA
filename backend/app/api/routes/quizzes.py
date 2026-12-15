from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.db.database import get_db
from app.db.models import QuizAttempt, User
from app.schemas.quiz import (
    QuizAttemptCreate,
    QuizAttemptResponse,
    QuizStatsResponse
)
from app.api.deps import get_current_user


router = APIRouter(
    prefix="/quizzes",
    tags=["Quiz Performance"]
)


@router.post(
    "/attempts",
    response_model=QuizAttemptResponse,
    status_code=status.HTTP_201_CREATED
)
def save_quiz_attempt(
    attempt_data: QuizAttemptCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    attempt = QuizAttempt(
        user_id=current_user.id,
        category=attempt_data.category.strip(),
        difficulty=attempt_data.difficulty.strip(),
        score=attempt_data.score,
        total_questions=attempt_data.total_questions
    )

    db.add(attempt)
    db.commit()
    db.refresh(attempt)

    return attempt


@router.get(
    "/history",
    response_model=list[QuizAttemptResponse]
)
def get_quiz_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    attempts = (
        db.query(QuizAttempt)
        .filter(QuizAttempt.user_id == current_user.id)
        .order_by(QuizAttempt.created_at.desc())
        .all()
    )

    return attempts


@router.get(
    "/stats",
    response_model=QuizStatsResponse
)
def get_quiz_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    stats = db.query(
        func.count(QuizAttempt.id),
        func.coalesce(func.sum(QuizAttempt.total_questions), 0),
        func.coalesce(func.sum(QuizAttempt.score), 0)
    ).filter(
        QuizAttempt.user_id == current_user.id
    ).first()

    total_attempts = stats[0]
    total_questions = stats[1]
    total_correct = stats[2]

    average_percentage = (
        (total_correct / total_questions) * 100
        if total_questions > 0
        else 0.0
    )

    return {
        "total_attempts": total_attempts,
        "total_questions_answered": total_questions,
        "total_correct_answers": total_correct,
        "average_score_percentage": round(
            average_percentage, 2
        )
    }