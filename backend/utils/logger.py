import logging
from logging.handlers import RotatingFileHandler

def setup_logger():
    """Configures and returns a logger for the application."""
    log_format = '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
    log_file = 'app.log'

    logging.basicConfig(level=logging.INFO, format=log_format)
    
    # Create a handler to write log records to a file, rotating at 5MB.
    file_handler = RotatingFileHandler(log_file, maxBytes=5 * 1024 * 1024, backupCount=5)
    file_handler.setFormatter(logging.Formatter(log_format))
    file_handler.setLevel(logging.INFO)

    # Get the root logger and add the file handler.
    logger = logging.getLogger()
    logger.addHandler(file_handler)
    
    return logger