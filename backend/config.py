import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    """Base configuration."""
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'a-very-secret-key'
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL') or 'mysql+pymysql://user:password@localhost/duckduckgo_db'
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    DDGS_PROXY = os.environ.get('DDGS_PROXY')
    DOWNLOAD_PATH = os.environ.get('DOWNLOAD_PATH') or 'downloads'
