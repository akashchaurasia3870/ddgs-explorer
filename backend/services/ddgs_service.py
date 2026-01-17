import logging
import os
import requests
from ddgs import DDGS
from exceptions import ServiceUnavailableError

logger = logging.getLogger(__name__)

class DDGSService:
    """Manages all interactions with the DuckDuckGo Search library."""

    def __init__(self, proxy=None):
        self.ddgs = DDGS(proxy=proxy)
    
    def _safe_search(self, method, **kwargs):
        """A helper method to safely call a DDGS search function."""
        try:
            query = kwargs.get('keywords')
            if not query:
                raise ValueError("Query cannot be empty")
                
            # Filter out None values
            params = {k: v for k, v in kwargs.items() if v is not None and k != 'keywords'}
            
            if method == 'text':
                results = list(self.ddgs.text(query, **params))
            elif method == 'images':
                results = list(self.ddgs.images(query, **params))
            elif method == 'videos':
                results = list(self.ddgs.videos(query, **params))
            elif method == 'news':
                results = list(self.ddgs.news(query, **params))
            else:
                raise ValueError(f"Unknown search method: {method}")
                
            return results
        except Exception as e:
            error_msg = str(e).lower()
            if "no results found" in error_msg:
                logger.info(f"No results found for {query}")
                return []
            logger.error(f"DDGS service error during search: {e}", exc_info=True)
            raise ServiceUnavailableError("Failed to retrieve search results from DuckDuckGo.")

    def search_text(self, keywords, region=None, safesearch="moderate", timelimit=None, max_results=10):
        """Performs a text search and returns the results."""
        return self._safe_search('text', 
            keywords=keywords,
            region=region,
            safesearch=safesearch,
            timelimit=timelimit,
            max_results=max_results
        )
    
    def search_images(self, keywords, region="us-en", safesearch="moderate", timelimit=None, max_results=10, size=None, color=None, type_image=None):
        """Performs an image search and returns the results."""
        return self._safe_search('images',
            keywords=keywords,
            region=region,
            safesearch=safesearch,
            timelimit=timelimit,
            max_results=max_results,
            size=size,
            color=color,
            type_image=type_image
        )

    def search_videos(self, keywords, region="us-en", safesearch="moderate", timelimit=None, max_results=10, resolution=None, duration=None):
        """Performs a video search and returns the results."""
        return self._safe_search('videos',
            keywords=keywords,
            region=region,
            safesearch=safesearch,
            timelimit=timelimit,
            max_results=max_results,
            resolution=resolution,
            duration=duration
        )

    def search_news(self, keywords, region="us-en", safesearch="moderate", timelimit=None, max_results=10):
        """Performs a news search and returns the results."""
        return self._safe_search('news',
            keywords=keywords,
            region=region,
            safesearch=safesearch,
            timelimit=timelimit,
            max_results=max_results
        )
    
    def download_content(self, results, user_id, content_type, download_base_path):
        """Downloads images or videos to a user-specific folder."""
        logger.info(f"Starting download for user {user_id}, content_type: {content_type}, {len(results)} items")
        
        if not results:
            logger.warning("No results provided for download")
            return None
        
        user_dir = os.path.join(download_base_path, str(user_id))
        content_dir = os.path.join(user_dir, content_type)
        os.makedirs(content_dir, exist_ok=True)
        logger.info(f"Created download directory: {content_dir}")
        
        downloaded_files = []
        for i, item in enumerate(results):
            if content_type == 'images':
                url = item.get('image')
            elif content_type == 'videos':
                # For videos, try different possible URL fields
                url = item.get('content') or item.get('embed_url')
            else:
                url = None
                
            if not url:
                logger.warning(f"No URL found for item {i+1}: {item}")
                continue

            try:
                logger.info(f"Downloading item {i+1}: {url}")
                response = requests.get(url, timeout=10, stream=True)
                response.raise_for_status()

                # Get proper file extension from content-type or use default
                content_type_header = response.headers.get('content-type', '')
                if 'image' in content_type_header:
                    ext = 'jpg'
                elif 'video' in content_type_header:
                    ext = 'mp4'
                else:
                    # Try to get extension from URL, fallback to defaults
                    url_parts = url.split('.')
                    if len(url_parts) > 1 and '/' not in url_parts[-1]:
                        ext = url_parts[-1].split('?')[0]  # Remove query params
                    else:
                        ext = 'jpg' if content_type == 'images' else 'mp4'
                
                filename = f"{content_type}_{i+1}.{ext}"
                file_path = os.path.join(content_dir, filename)

                with open(file_path, 'wb') as f:
                    for chunk in response.iter_content(chunk_size=8192):
                        f.write(chunk)
                
                downloaded_files.append(file_path)
                logger.info(f"Successfully downloaded {content_type} file to {file_path}")

            except requests.RequestException as e:
                logger.error(f"Failed to download {url}: {e}")
            except Exception as e:
                logger.error(f"Unexpected error downloading {url}: {e}")
        
        logger.info(f"Download completed. {len(downloaded_files)} files downloaded successfully")
        return content_dir if downloaded_files else None