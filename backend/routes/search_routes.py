import logging
from flask import Blueprint, jsonify, request, current_app
from services.ddgs_service import DDGSService
from models import db
from models.search_log import SearchLog
from exceptions import InvalidSearchParametersError, APIException

search_bp = Blueprint('search', __name__, url_prefix='/api/v1/search')
logger = logging.getLogger(__name__)

def validate_keywords(data):
    """Helper function to validate the presence of keywords."""
    keywords = data.get('keywords')
    if not keywords or not isinstance(keywords, str):
        raise InvalidSearchParametersError("Missing 'keywords' or it is not a string.")
    return keywords

def log_search(keywords, search_type, status, user_id, error_message=None, results_count=None, region=None, user_ip=None, download_path=None):
    """Logs a search query to the database."""
    log_entry = SearchLog(
        query=keywords,
        search_type=search_type,
        status=status,
        user_id=user_id,
        error_message=error_message,
        results_count=results_count,
        region=region,
        user_ip=user_ip,
        download_path=download_path
    )
    db.session.add(log_entry)
    db.session.commit()
    return log_entry.id

@search_bp.route('/text', methods=['POST'])
def search_text():
    """API endpoint for text search."""
    logger.info(f"Text search request from {request.remote_addr}")
    
    try:
        data = request.json
        logger.info(f"Request data: {data}")
        
        keywords = validate_keywords(data)
        search_type = 'text'
        results = []
        user_id = data.get('user_id')
        
        logger.info(f"Starting text search for keywords: '{keywords}', user_id: {user_id}")
        
        ddgs_service = DDGSService(proxy=current_app.config.get('DDGS_PROXY'))
        results = ddgs_service.search_text(
            keywords=keywords,
            region=data.get('region'),
            safesearch=data.get('safesearch', 'moderate'),
            timelimit=data.get('timelimit'),
            max_results=data.get('max_results', 10)
        )
        
        logger.info(f"Text search completed successfully. Found {len(results)} results")
        
        log_id = log_search(keywords, search_type, 'success', user_id, results_count=len(results), region=data.get('region'), user_ip=request.remote_addr)
        logger.info(f"Search logged with ID: {log_id}")
        
        return jsonify({'status': 'success', 'data': results, 'log_id': log_id})

    except InvalidSearchParametersError as e:
        logger.error(f"Invalid search parameters: {str(e)}")
        log_id = log_search(data.get('keywords', ''), 'text', 'failed', data.get('user_id'), error_message=str(e), user_ip=request.remote_addr)
        return jsonify({'status': 'error', 'message': str(e), 'log_id': log_id}), 400
    except APIException as e:
        logger.error(f"API exception in text search: {str(e)}")
        log_id = log_search(keywords, search_type, 'failed', user_id, error_message=str(e), region=data.get('region'), user_ip=request.remote_addr)
        return jsonify({'status': 'error', 'message': str(e), 'log_id': log_id}), e.status_code
    except Exception as e:
        logger.error(f"Unexpected error in text search: {str(e)}", exc_info=True)
        log_id = log_search(data.get('keywords', '') if 'data' in locals() else '', 'text', 'failed', data.get('user_id') if 'data' in locals() else None, error_message='An unexpected error occurred.', user_ip=request.remote_addr)
        return jsonify({'status': 'error', 'message': 'An internal server error occurred.', 'log_id': log_id}), 500


@search_bp.route('/images', methods=['POST'])
def search_images():
    """API endpoint for image search with optional download."""
    logger.info(f"Image search request from {request.remote_addr}")
    
    try:
        data = request.json
        logger.info(f"Request data: {data}")
        
        keywords = validate_keywords(data)
        user_id = data.get('user_id')
        download_flag = data.get('download', False)
        search_type = 'images'
        download_path = None
        
        logger.info(f"Starting image search for keywords: '{keywords}', user_id: {user_id}, download: {download_flag}")
        
        ddgs_service = DDGSService(proxy=current_app.config.get('DDGS_PROXY'))
        results = ddgs_service.search_images(
            keywords=keywords,
            region=data.get('region'),
            safesearch=data.get('safesearch', 'moderate'),
            timelimit=data.get('timelimit'),
            max_results=data.get('max_results', 10),
            size=data.get('size'),
            color=data.get('color'),
            type_image=data.get('type_image')
        )
        
        logger.info(f"Image search completed successfully. Found {len(results)} results")

        if download_flag and results:
            logger.info(f"Starting download of {len(results)} images")
            download_path = ddgs_service.download_content(results, user_id, search_type, current_app.config.get('DOWNLOAD_PATH'))
            if download_path:
                logger.info(f"Images downloaded to: {download_path}")
            else:
                logger.error("Download failed or no files were saved.")
        
        log_id = log_search(keywords, search_type, 'success', user_id, results_count=len(results), region=data.get('region'), user_ip=request.remote_addr, download_path=download_path)
        logger.info(f"Search logged with ID: {log_id}")
        
        response_data = {'status': 'success', 'data': results, 'log_id': log_id}
        if download_path:
            response_data['download_path'] = download_path
        
        return jsonify(response_data)

    except InvalidSearchParametersError as e:
        logger.error(f"Invalid search parameters: {str(e)}")
        log_id = log_search(data.get('keywords', ''), 'images', 'failed', data.get('user_id'), error_message=str(e), user_ip=request.remote_addr)
        return jsonify({'status': 'error', 'message': str(e), 'log_id': log_id}), 400
    except APIException as e:
        logger.error(f"API exception in image search: {str(e)}")
        log_id = log_search(keywords, search_type, 'failed', user_id, error_message=str(e), region=data.get('region'), user_ip=request.remote_addr)
        return jsonify({'status': 'error', 'message': str(e), 'log_id': log_id}), e.status_code
    except Exception as e:
        logger.error(f"Unexpected error in image search: {str(e)}", exc_info=True)
        log_id = log_search(data.get('keywords', '') if 'data' in locals() else '', 'images', 'failed', data.get('user_id') if 'data' in locals() else None, error_message='An unexpected error occurred.', user_ip=request.remote_addr)
        return jsonify({'status': 'error', 'message': 'An internal server error occurred.', 'log_id': log_id}), 500

@search_bp.route('/videos', methods=['POST'])
def search_videos():
    """API endpoint for video search with optional download."""
    logger.info(f"Video search request from {request.remote_addr}")
    
    try:
        data = request.json
        logger.info(f"Request data: {data}")
        
        keywords = validate_keywords(data)
        user_id = data.get('user_id')
        download_flag = data.get('download', False)
        search_type = 'videos'
        download_path = None
        
        logger.info(f"Starting video search for keywords: '{keywords}', user_id: {user_id}, download: {download_flag}")

        ddgs_service = DDGSService(proxy=current_app.config.get('DDGS_PROXY'))
        results = ddgs_service.search_videos(
            keywords=keywords,
            region=data.get('region'),
            safesearch=data.get('safesearch', 'moderate'),
            timelimit=data.get('timelimit'),
            max_results=data.get('max_results', 10),
            resolution=data.get('resolution'),
            duration=data.get('duration')
        )
        
        logger.info(f"Video search completed successfully. Found {len(results)} results")
        
        if download_flag and results:
            logger.info(f"Starting download of {len(results)} videos")
            download_path = ddgs_service.download_content(results, user_id, search_type, current_app.config.get('DOWNLOAD_PATH'))
            if download_path:
                logger.info(f"Videos downloaded to: {download_path}")
            else:
                logger.error("Download failed or no files were saved.")

        log_id = log_search(keywords, search_type, 'success', user_id, results_count=len(results), region=data.get('region'), user_ip=request.remote_addr, download_path=download_path)
        logger.info(f"Search logged with ID: {log_id}")

        response_data = {'status': 'success', 'data': results, 'log_id': log_id}
        if download_path:
            response_data['download_path'] = download_path

        return jsonify(response_data)

    except InvalidSearchParametersError as e:
        logger.error(f"Invalid search parameters: {str(e)}")
        log_id = log_search(data.get('keywords', ''), 'videos', 'failed', data.get('user_id'), error_message=str(e), user_ip=request.remote_addr)
        return jsonify({'status': 'error', 'message': str(e), 'log_id': log_id}), 400
    except APIException as e:
        logger.error(f"API exception in video search: {str(e)}")
        log_id = log_search(keywords, search_type, 'failed', user_id, error_message=str(e), region=data.get('region'), user_ip=request.remote_addr)
        return jsonify({'status': 'error', 'message': str(e), 'log_id': log_id}), e.status_code
    except Exception as e:
        logger.error(f"Unexpected error in video search: {str(e)}", exc_info=True)
        log_id = log_search(data.get('keywords', '') if 'data' in locals() else '', 'videos', 'failed', data.get('user_id') if 'data' in locals() else None, error_message='An unexpected error occurred.', user_ip=request.remote_addr)
        return jsonify({'status': 'error', 'message': 'An internal server error occurred.', 'log_id': log_id}), 500

@search_bp.route('/news', methods=['POST'])
def search_news():
    """API endpoint for news search."""
    logger.info(f"News search request from {request.remote_addr}")
    
    try:
        data = request.json
        logger.info(f"Request data: {data}")
        
        keywords = validate_keywords(data)
        search_type = 'news'
        results = []
        user_id = data.get('user_id')
        
        logger.info(f"Starting news search for keywords: '{keywords}', user_id: {user_id}")
        
        ddgs_service = DDGSService(proxy=current_app.config.get('DDGS_PROXY'))
        results = ddgs_service.search_news(
            keywords=keywords,
            region=data.get('region'),
            safesearch=data.get('safesearch', 'moderate'),
            timelimit=data.get('timelimit'),
            max_results=data.get('max_results', 10)
        )
        
        logger.info(f"News search completed successfully. Found {len(results)} results")
        
        log_id = log_search(keywords, search_type, 'success', user_id, results_count=len(results), region=data.get('region'), user_ip=request.remote_addr)
        logger.info(f"Search logged with ID: {log_id}")
        
        return jsonify({'status': 'success', 'data': results, 'log_id': log_id})

    except InvalidSearchParametersError as e:
        logger.error(f"Invalid search parameters: {str(e)}")
        log_id = log_search(data.get('keywords', ''), 'news', 'failed', data.get('user_id'), error_message=str(e), user_ip=request.remote_addr)
        return jsonify({'status': 'error', 'message': str(e), 'log_id': log_id}), 400
    except APIException as e:
        logger.error(f"API exception in news search: {str(e)}")
        log_id = log_search(keywords, search_type, 'failed', user_id, error_message=str(e), region=data.get('region'), user_ip=request.remote_addr)
        return jsonify({'status': 'error', 'message': str(e), 'log_id': log_id}), e.status_code
    except Exception as e:
        logger.error(f"Unexpected error in news search: {str(e)}", exc_info=True)
        log_id = log_search(data.get('keywords', '') if 'data' in locals() else '', 'news', 'failed', data.get('user_id') if 'data' in locals() else None, error_message='An unexpected error occurred.', user_ip=request.remote_addr)
        return jsonify({'status': 'error', 'message': 'An internal server error occurred.', 'log_id': log_id}), 500

# New route to retrieve downloaded content
@search_bp.route('/content/<int:log_id>', methods=['GET'])
def get_downloaded_content(log_id):
    """API endpoint to get the download path from a log entry."""
    logger.info(f"Content request for log_id: {log_id} from {request.remote_addr}")
    
    try:
        log_entry = SearchLog.query.get(log_id)
        if not log_entry:
            logger.warning(f"Log entry not found for ID: {log_id}")
            return jsonify({'status': 'error', 'message': 'Log entry not found.'}), 404
        
        logger.info(f"Found log entry: {log_entry.query}, download_path: {log_entry.download_path}")
        
        if log_entry.download_path:
            return jsonify({'status': 'success', 'download_path': log_entry.download_path})
        else:
            return jsonify({'status': 'info', 'message': 'No content was downloaded for this search.'})
            
    except Exception as e:
        logger.error(f"Unexpected error in get_downloaded_content: {str(e)}", exc_info=True)
        return jsonify({'status': 'error', 'message': 'An internal server error occurred.'}), 500