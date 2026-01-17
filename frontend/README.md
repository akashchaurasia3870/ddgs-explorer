# DDGS Frontend

A React frontend for the DuckDuckGo Search API backend.

## Features

- Search text, images, and videos using DuckDuckGo
- Download images and videos (optional)
- Responsive design
- Real-time search results display

## Setup

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Make sure the backend is running on `http://localhost:5000`

3. Start the frontend:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Usage

1. Select search type (Text, Images, or Videos)
2. Enter search keywords
3. Set maximum results (1-50)
4. For images/videos, optionally enable download
5. Click Search

## API Integration

The frontend communicates with the backend API at:
- `POST /api/v1/search/text` - Text search
- `POST /api/v1/search/images` - Image search
- `POST /api/v1/search/videos` - Video search
- `GET /api/v1/search/content/<log_id>` - Get download path

## Build for Production

```bash
npm run build
```