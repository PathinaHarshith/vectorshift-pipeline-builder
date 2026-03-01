# VectorShift Pipeline Builder

## Quick Start

### 1. Start the Backend
Open a terminal in this folder and run:
```
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```
Backend runs at http://localhost:8000

### 2. Start the Frontend
Open a SECOND terminal in this folder and run:
```
cd frontend
npm install
npm start
```
Frontend opens at http://localhost:3000

## Done!
- Drag nodes from the toolbar onto the canvas
- Connect them by dragging between handles
- Click "Submit Pipeline" to analyze
