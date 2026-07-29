# D:\digitaizecraft\backend\config\exceptions.py

"""
Custom Exception Handler for Django REST Framework.

Provides a consistent JSON error response across all API endpoints.
"""

from rest_framework.views import exception_handler


def custom_exception_handler(exc, context):
    """
    Standard JSON error response format.

    Example:
    {
        "success": false,
        "status": 400,
        "error": {
            "type": "ValidationError",
            "message": "Validation Error",
            "details": {
                "email": [
                    "This field is required."
                ]
            }
        }
    }
    """

    response = exception_handler(exc, context)

    # Let Django handle unexpected exceptions normally
    if response is None:
        return response

    # Determine a clean error message
    if isinstance(response.data, dict):
        message = response.data.get("detail", "Validation Error")
    else:
        message = "Validation Error"

    # Standardize response payload
    response.data = {
        "success": False,
        "status": response.status_code,
        "error": {
            "type": exc.__class__.__name__,
            "message": str(message),
            "details": response.data,
        },
    }

    return response