from fastapi import APIRouter, HTTPException

from app.schemas.url_checker import (
    URLCheckRequest,
    URLCheckResponse
)

from app.services.url_analyzer import analyze_url


router = APIRouter(
    prefix="/url-checker",
    tags=["URL Safety Checker"]
)


@router.post(
    "/analyze",
    response_model=URLCheckResponse
)
def check_url(request: URLCheckRequest):

    try:
        result = analyze_url(request.url)

        return result

    except ValueError as error:
        raise HTTPException(
            status_code=422,
            detail=str(error)
        )