# 🔍 DDGS Search Application

A modern, full-stack web application for searching text, images, videos, and news using the DuckDuckGo Search API with advanced filtering and caching capabilities.

> **Note**: This project is created for learning purposes to demonstrate full-stack development with React and Flask.

## ✨ Features

### 🔍 Multi-Type Search
- **Text Search** - Web pages and articles
- **Image Search** - Photos with advanced filters (size, color, type)
- **Video Search** - Videos with quality and duration filters
- **News Search** - Latest news articles

### 🎛️ Advanced Filters
- **Results Count** - 5, 10, 20, or 50 results
- **Time Filters** - Day, Week, Month, Year
- **Grid Layout** - 4 or 5 columns display
- **Image Filters** - Size, Color, Type
- **Video Filters** - Resolution, Duration
- **Auto-Download** - Direct download for images and videos

### 🚀 Performance
- **Smart Caching** - 5-minute cache for faster results
- **Responsive Design** - Works on all devices
- **Real-time Search** - Instant results display
- **Error Handling** - Graceful error management

## 📸 Screenshots


### Text Search Results
<!-- Add screenshot of text search results here -->
![Text Search](screenshots/image1.png)

### Image Search with Filters
<!-- Add screenshot of image search with filters here -->
![Image Search](screenshots/image2.png)

### Video Search Results
<!-- Add screenshot of video search results here -->
![Video Search](screenshots/image3.png)

### News Search Results
<!-- Add screenshot of news search results here -->
![News Search](screenshots/image4.png)

## 🛠️ Tech Stack

### Backend
- **Flask** - Python web framework
- **SQLAlchemy** - Database ORM
- **DDGS** - DuckDuckGo Search API
- **MySQL** - Database (configurable)

### Frontend
- **React** - UI framework
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Icons** - Icon library

## 🚀 Quick Start

### Prerequisites
- Python 3.10+
- Node.js 16+
- MySQL (optional)

### 1. Clone Repository
```bash
git clone <repository-url>
cd ddgs
```

### 2. Manual Setup

#### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python app.py
```

#### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### 3. Access Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## ⚙️ Configuration

Create `.env` file in backend directory:

```env
SECRET_KEY=your-secret-key
DATABASE_URL=mysql+pymysql://user:password@localhost/ddgs_db
DDGS_PROXY=http://proxy:port  # Optional
DOWNLOAD_PATH=downloads       # Optional
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/search/text` | Text search |
| POST | `/api/v1/search/images` | Image search |
| POST | `/api/v1/search/videos` | Video search |
| POST | `/api/v1/search/news` | News search |
| GET | `/api/v1/search/content/<log_id>` | Get download path |

## 🎯 Usage

1. **Select Search Type** - Choose from Text, Images, Videos, or News
2. **Enter Keywords** - Type your search query
3. **Apply Filters** - Set results count, time limit, and type-specific filters
4. **Choose Layout** - Select 4 or 5 column grid display
5. **Enable Download** - Toggle auto-download for images/videos
6. **Search** - Click search button to get results

## 🔧 Features in Detail

### Search Types
- **Text**: Web search with title, URL, and description
- **Images**: Visual search with download capability
- **Videos**: Video search with embedded previews
- **News**: Latest news with date and source

### Filtering Options
- **Time-based**: Filter by recency (day, week, month, year)
- **Result count**: Control number of results (5-50)
- **Image-specific**: Size, color, and type filters
- **Video-specific**: Resolution and duration filters
- **Layout**: Customizable grid display (4 or 5 columns)

### Caching System
- **5-minute cache** for identical searches
- **Smart key generation** includes all filter parameters
- **Cache indicators** show fresh vs cached results
- **Automatic cleanup** prevents memory overflow

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## Acknowledgments

- [DDGS Library](https://github.com/deedy5/duckduckgo_search) - DuckDuckGo Search API
- [React](https://reactjs.org/) - Frontend framework
- [Flask](https://flask.palletsprojects.com/) - Backend framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling framework

---

**Made with ❤️ using DDGS API**