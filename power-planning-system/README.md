# Power Planning System - Setup Guide

## Project Overview
AI-Based Future Electricity Demand Prediction and Renewable Energy Infrastructure Planning System for India

## Project Structure
```
power-planning-system/
├── backend/                    # Python Flask API
│   ├── app/
│   │   ├── models/            # Database models
│   │   ├── routes/            # API endpoints
│   │   ├── utils/             # ML and Geospatial utilities
│   │   └── __init__.py        # Flask app factory
│   ├── data/                  # Historical data storage
│   ├── requirements.txt       # Python dependencies
│   ├── run.py                 # Entry point
│   └── .env                   # Environment variables
│
└── frontend/                   # React Application
    ├── src/
    │   ├── components/        # Reusable components
    │   ├── pages/             # Page components
    │   ├── utils/             # API client
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    ├── vite.config.js
    └── index.html
```

## System Modules

### 1. **Data Collection & Preprocessing**
- Historical electricity consumption data
- Weather information (temperature, wind, solar radiation)
- Land-use and geographic data
- Population and industrial statistics

### 2. **Electricity Demand Prediction**
- LSTM (Long Short-Term Memory) neural networks
- XGBoost regression models
- ARIMA time series forecasting
- Ensemble methods for improved accuracy
- Short-term and long-term forecasts

### 3. **Urban-Rural Impact Analysis**
- Analyze demand distribution across regions
- Identify imbalances in electricity allocation
- Calculate impact of urban/industrial usage on rural areas
- Provide recommendations for balanced distribution

### 4. **Geospatial Analysis & Renewable Site Identification**
- Identify suitable locations for solar plants
- Wind farm site assessment
- Hydro power plant planning
- Land availability analysis
- Transmission corridor optimization

### 5. **Renewable Power Generation Planning**
- Capacity analysis and estimation
- Generation potential calculations
- Integration with grid infrastructure
- Environmental impact assessment

### 6. **Intelligent Electricity Distribution**
- Demand-based allocation
- Priority-level allocation
- Transmission loss minimization
- Grid health monitoring
- Reliability optimization

### 7. **Visualization & Analytics Dashboard**
- Demand forecasting charts
- Geographic mapping of resources
- Distribution analysis
- Grid health monitoring
- Real-time analytics

## Backend Setup

### Prerequisites
- Python 3.8+
- pip (Python package manager)

### Installation Steps

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Create virtual environment:**
```bash
python -m venv venv
```

3. **Activate virtual environment:**
```bash
# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

4. **Install dependencies:**
```bash
pip install -r requirements.txt
```

5. **Run the server:**
```bash
python run.py
```

The backend will start on `http://localhost:5000`

### API Endpoints

#### Prediction Module (`/api/prediction`)
- `POST /forecast` - Generate demand forecast
- `GET /historical/<region>/<area_name>` - Get historical data
- `POST /upload-historical` - Upload CSV data
- `GET /impact-analysis/<region>` - Analyze urban-rural impact

#### Geospatial Module (`/api/geospatial`)
- `GET /suitable-locations/<resource_type>` - Find suitable locations
- `POST /assess-suitability` - Assess location suitability
- `POST /transmission-corridors` - Identify transmission routes
- `GET /renewable-resources` - List renewable resources
- `POST /capacity-analysis` - Analyze generation capacity

#### Distribution Module (`/api/distribution`)
- `POST /allocate-electricity` - Calculate optimal allocation
- `GET /area-wise-distribution` - Get distribution plan
- `POST /grid-analysis` - Analyze grid health
- `POST /minimize-losses` - Optimize transmission losses

## Frontend Setup

### Prerequisites
- Node.js 16+ and npm

### Installation Steps

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

The frontend will start on `http://localhost:3000`

### Build for Production
```bash
npm run build
```

## Configuration

### Backend Configuration (.env file)
```
FLASK_ENV=development
FLASK_APP=run.py
DATABASE_URL=sqlite:///power_planning.db
SECRET_KEY=your-secret-key-here
```

### Frontend API Configuration
Update the API base URL in `src/utils/api.js` if backend is running on a different URL.

## Key Features

✅ **Demand Forecasting**
- Predict electricity demand using LSTM, XGBoost, and ARIMA
- Ensemble methods for better accuracy
- Confidence intervals for predictions

✅ **Geospatial Analysis**
- Identify suitable locations for renewable energy
- Assess environmental and geographical factors
- Calculate optimal transmission routes

✅ **Smart Distribution**
- Allocate electricity based on demand and priority
- Minimize transmission losses
- Monitor grid health

✅ **Urban-Rural Impact Analysis**
- Analyze demand patterns across regions
- Identify imbalances
- Provide recommendations

✅ **Interactive Dashboard**
- Real-time visualization of data
- Map-based location identification
- Comprehensive analytics and reports

## Data Format

### Historical Data CSV Format
```csv
region,area_name,consumption_mwh,date,temperature,humidity,wind_speed,solar_radiation,population,industrial_output
urban,Mumbai,1500,2024-01-15T10:00:00Z,32,75,12,180,2000000,50000
rural,Village A,200,2024-01-15T10:00:00Z,28,65,8,150,50000,100
industrial,Industrial Zone,3000,2024-01-15T10:00:00Z,35,80,15,200,10000,75000
```

## Technologies Used

### Backend
- **Framework:** Flask
- **Database:** SQLAlchemy with SQLite
- **ML Libraries:** TensorFlow, Keras, XGBoost, Scikit-learn
- **Geospatial:** GeoPandas, Shapely, Folium
- **Time Series:** Statsmodels (ARIMA)

### Frontend
- **Framework:** React 18
- **UI:** Tailwind CSS
- **Charts:** Recharts
- **Maps:** React Leaflet
- **Build Tool:** Vite

## Expected Outcomes

✔ Accurate future electricity demand forecasting for all regions  
✔ Increased electricity generation capacity identification  
✔ Balanced power distribution across rural, urban, and industrial areas  
✔ Reduced rural electricity shortages  
✔ Optimized renewable energy utilization  
✔ Minimized grid overload and electricity lag  

## Troubleshooting

### Backend Issues
- **Module not found:** Ensure all dependencies are installed: `pip install -r requirements.txt`
- **Database errors:** Delete `power_planning.db` to reset the database
- **Port already in use:** Change port in `run.py` or kill the process using port 5000

### Frontend Issues
- **Dependencies issue:** Run `npm install` again
- **API connection error:** Verify backend is running on `localhost:5000`
- **Port 3000 in use:** Change port in `vite.config.js`

## Future Enhancements

- Integration with real-time IoT sensors
- Advanced ML models with deep learning
- Blockchain-based grid management
- Mobile application
- Multi-user authentication
- Data export and reporting features
- Integration with existing power grid systems

## Team & Support

For questions or issues, refer to the API documentation and module comments in the source code.

---

**Version:** 1.0.0  
**Last Updated:** January 2026
