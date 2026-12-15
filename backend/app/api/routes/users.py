from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.api.deps import get_current_user
from app.db.database import get_db
from app.db.models import User, QuizAttempt
from app.schemas.user import UserResponse
from app.schemas.dashboard import (
    DashboardResponse,
    DashboardProfile,
    DashboardRecentAttempt,
    CategoryPerformance
)


router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


@router.get(
    "/me",
    response_model=UserResponse
)
def get_my_profile(
    current_user: User = Depends(get_current_user)
):
    return current_user


@router.get(
    "/dashboard",
    response_model=DashboardResponse
)
def get_dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    # Overall quiz statistics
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

    # Recent quiz attempts
    attempts = (
        db.query(QuizAttempt)
        .filter(
            QuizAttempt.user_id == current_user.id
        )
        .order_by(
            QuizAttempt.created_at.desc()
        )
        .limit(5)
        .all()
    )

    recent_attempts = []

    for attempt in attempts:
        percentage = (
            (attempt.score / attempt.total_questions) * 100
            if attempt.total_questions > 0
            else 0.0
        )

        recent_attempts.append(
            DashboardRecentAttempt(
                id=attempt.id,
                category=attempt.category,
                difficulty=attempt.difficulty,
                score=attempt.score,
                total_questions=attempt.total_questions,
                percentage=round(percentage, 2),
                created_at=attempt.created_at
            )
        )

    # Category-wise performance
    category_stats = db.query(
        QuizAttempt.category,
        func.count(QuizAttempt.id),
        func.coalesce(func.sum(QuizAttempt.score), 0),
        func.coalesce(func.sum(QuizAttempt.total_questions), 0)
    ).filter(
        QuizAttempt.user_id == current_user.id
    ).group_by(
        QuizAttempt.category
    ).all()

    category_performance = []

    for category, count, correct, questions in category_stats:

        percentage = (
            (correct / questions) * 100
            if questions > 0
            else 0.0
        )

        category_performance.append(
            CategoryPerformance(
                category=category,
                attempts=count,
                total_correct=correct,
                total_questions=questions,
                average_score_percentage=round(
                    percentage, 2
                )
            )
        )

    # Build dashboard response
    return DashboardResponse(
        user=DashboardProfile.model_validate(current_user),

        total_attempts=total_attempts,
        total_questions_answered=total_questions,
        total_correct_answers=total_correct,
        average_score_percentage=round(
            average_percentage, 2
        ),

        recent_attempts=recent_attempts,
        category_performance=category_performance
    )