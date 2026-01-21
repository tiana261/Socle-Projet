"""
Error messages for the application.

This module provides standardized error messages for the application.
"""

class ErrorMessages:
    """
    Standardized error messages for the application.
    """
    # User-related error messages
    USER_NOT_FOUND = "The user with this id does not exist in the system"
    USER_ALREADY_EXISTS = "The user with this email already exists in the system"
    INCORRECT_PASSWORD = "Incorrect password"
    INACTIVE_USER = "Inactive user"
    
    # Document-related error messages
    DOCUMENT_NOT_FOUND = "Document not found"
    DOCUMENT_VERSION_NOT_FOUND = "Document version not found"
    NOT_ENOUGH_PERMISSIONS = "Not enough permissions"
    
    # Tag-related error messages
    TAG_NOT_FOUND = "Tag not found"
    TAG_ALREADY_EXISTS = "Tag with this name already exists"
    
    # Authentication-related error messages
    AUTHENTICATION_REQUIRED = "Authentication required"
    INVALID_CREDENTIALS = "Could not validate credentials"
    INVALID_TOKEN = "Invalid token"
    TOKEN_EXPIRED = "Token has expired"
    
    # CSV-related error messages
    CSV_FILE_NOT_FOUND = "CSV file not found"
    CSV_PROCESSING_ERROR = "Error processing CSV file"
    DATA_DIRECTORY_NOT_FOUND = "Data directory not found"
    NO_CSV_FILES_FOUND = "No CSV files found in data directory"
