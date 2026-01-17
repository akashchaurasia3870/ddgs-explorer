import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from config import Config
from models import db
from routes.search_routes import search_bp
from routes.download_routes import download_bp
from utils.logger import setup_logger
import logging

def create_app(config_class=Config):
    """Application factory function."""
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Enable CORS for frontend communication
    CORS(app)

    # Initialize extensions
    db.init_app(app)

    # Setup logging
    setup_logger()
    logger = logging.getLogger(__name__)

    # Register blueprints
    app.register_blueprint(search_bp)
    app.register_blueprint(download_bp)

    @app.route('/')
    def index():
        logger.info(f"Welcome endpoint accessed from {request.remote_addr}")
        return jsonify({"message": "Welcome to the DDGS Search API"})

    return app

if __name__ == '__main__':
    # Create an app instance
    app = create_app()

    # Create database tables if they don't exist
    with app.app_context():
        db.create_all()

    # Run the Flask development server
    app.run(debug=True, host='0.0.0.0', port=5000)