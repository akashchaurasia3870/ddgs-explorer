from datetime import datetime
from . import db

class SearchLog(db.Model):
    """Represents a log of a search query."""
    __tablename__ = 'search_logs'
    
    id = db.Column(db.Integer, primary_key=True)
    query = db.Column(db.String(255), nullable=False)
    search_type = db.Column(db.String(50), nullable=False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    status = db.Column(db.String(20), nullable=False)
    error_message = db.Column(db.Text, nullable=True)
    results_count = db.Column(db.Integer, nullable=True)
    region = db.Column(db.String(10), nullable=True)
    user_ip = db.Column(db.String(45), nullable=True)
    # New columns for user and downloaded content
    user_id = db.Column(db.String(50), nullable=True)
    download_path = db.Column(db.String(255), nullable=True)

    def __repr__(self):
        return f"<SearchLog {self.query} - {self.status}>"