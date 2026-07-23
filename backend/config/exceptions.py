"""
Custom Exception Handler for Django REST Framework.
Standardizes error response structures across all endpoints.
"""

from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status

def custom_exception_handler(exc, context):
    """
    Returns a unified error payload JSON structure:
    {
        "success": false,
        "error": {
            "type": "ValidationError",
            "message": "Detailed error string",
            "details": {...}
        }
    }
    """
    response = exception_handler(exc, context)

    if response is not None:
        custom_data = {
            'success': False,
            'error': {
                'type': exc.__class__.__name__,
                'message': str(exc),
                'details': response.data
            }
        }
        response.data = custom_data

    return response
