# Power Planning System

A comprehensive React + Flask application for electricity demand prediction, geospatial analysis, and power distribution management.

## Features

- **Demand Prediction**: Machine learning-based electricity demand forecasting
- **Geospatial Analysis**: Map-based visualization of power distribution across regions
- **Distribution Network**: Optimize power distribution and network analysis
- **Data Management**: Upload and manage electricity data

## Project Structure

```
power-planning-system/
├── frontend/              # React application
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── utils/         # API utilities
│   │   └── App.jsx        # Main app component
│   └── package.json
├── backend/               # Flask API
│   ├── app/
│   │   ├── models/        # Data models
│   │   ├── routes/        # API endpoints
│   │   └── utils/         # Utilities
│   ├── run.py             # Entry point
│   └── requirements.txt
└── README.md
```

## Installation

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
```

### Frontend Setup
```bash
cd frontend
npm install
```

## Running the Application

### Option 1: Using scripts
**Windows:**
```bash
start.bat
```

**Linux/Mac:**
```bash
bash start.sh
```

### Option 2: Manual startup

**Terminal 1 - Backend:**
```bash
cd backend
python run.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/predictions` - Get predictions
- `POST /api/predictions` - Create new prediction
- `GET /api/geospatial` - Get geospatial data
- `GET /api/distribution` - Get distribution data
- `GET /api/data` - Get all data
- `POST /api/data/upload` - Upload data file

## Technology Stack

**Frontend:**
- React 18.2
- Vite
- React Router
- Tailwind CSS
- Recharts (for charts)
- React Leaflet (for maps)
- Axios (for API calls)

**Backend:**
- Flask 2.3
- Flask-CORS
- Pandas
- NumPy
- Scikit-learn

## License

MIT
