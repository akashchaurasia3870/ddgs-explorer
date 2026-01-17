import requests
from flask import Blueprint, request, jsonify, Response
import logging
import os

download_bp = Blueprint('download', __name__, url_prefix='/api/v1/download')
logger = logging.getLogger(__name__)

@download_bp.route('/proxy', methods=['POST'])
def proxy_download():
    """Proxy download to avoid CORS issues."""
    try:
        data = request.get_json()
        url = data.get('url')
        filename = data.get('filename', 'download')
        
        if not url:
            return jsonify({'error': 'URL is required'}), 400
        
        logger.info(f"Proxying download for URL: {url}")
        
        # Make request to external URL
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
        
        try:
            response = requests.get(url, headers=headers, stream=True, timeout=30)
            response.raise_for_status()
        except Exception as req_error:
            logger.error(f"Request failed: {str(req_error)}")
            return jsonify({'error': f'Failed to fetch URL: {str(req_error)}'}), 400
        
        # Get content type
        content_type = response.headers.get('content-type', 'application/octet-stream')
        
        # Create response with proper headers
        def generate():
            for chunk in response.iter_content(chunk_size=8192):
                if chunk:
                    yield chunk
        
        return Response(
            generate(),
            content_type=content_type,
            headers={
                'Content-Disposition': f'attachment; filename="{filename}"',
                'Access-Control-Allow-Origin': '*'
            }
        )
        
    except requests.exceptions.RequestException as e:
        logger.error(f"Download proxy error: {str(e)}")
        return jsonify({'error': f'Failed to download: {str(e)}'}), 500
    except Exception as e:
        logger.error(f"Unexpected error in download proxy: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500