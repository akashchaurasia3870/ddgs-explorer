class APIException(Exception):
    """Base exception for all custom API errors."""
    def __init__(self, message, status_code=500):
        super().__init__(message)
        self.status_code = status_code

class InvalidSearchParametersError(APIException):
    """Raised when required search parameters are missing or invalid."""
    def __init__(self, message="Invalid search parameters provided."):
        super().__init__(message, status_code=400)

class ServiceUnavailableError(APIException):
    """Raised when the external DDGS service is unavailable."""
    def __init__(self, message="Search service is currently unavailable."):
        super().__init__(message, status_code=503)