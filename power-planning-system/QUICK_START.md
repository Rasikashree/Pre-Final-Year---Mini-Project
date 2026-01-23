# Quick Start Guide - Power Planning System

## 🚀 Getting Started in 5 Minutes

### Step 1: Backend Setup (Python)

```bash
# Navigate to backend directory
cd power-planning-system\backend

# Create virtual environment (Windows)
python -m venv venv
venv\Scripts\activate

# Or for Linux/Mac
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run backend server
python run.py
```

**Backend will be available at:** `http://localhost:5000`

### Step 2: Frontend Setup (React)

```bash
# In a new terminal, navigate to frontend
cd power-planning-system\frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Frontend will be available at:** `http://localhost:3000`

---

## 📊 Dashboard Features

### 1. **Home Page**
- Overview of all system modules
- Quick navigation to features
- Technology stack information

### 2. **Demand Prediction** (`/prediction`)
- Generate demand forecasts using ML models
- Analyze urban-rural impact on electricity distribution
- View historical data
- Supported models: LSTM, XGBoost, ARIMA, Ensemble

### 3. **Geospatial Analysis** (`/geospatial`)
- Identify suitable locations for renewable energy plants
- Assess location suitability with geographic factors
- Analyze renewable generation capacity
- Interactive maps showing potential sites

### 4. **Distribution Planning** (`/distribution`)
- Allocate electricity based on demand and priority
- Monitor grid health
- Analyze transmission losses
- Optimize power delivery

### 5. **Data Management** (`/data-management`)
- Upload historical electricity consumption data via CSV
- Download sample CSV template
- Data format validation

---

## 📁 Project Structure

```
power-planning-system/
├── backend/
│   ├── app/
│   │   ├── models/
│   │   │   └── electricity_data.py       # Database models
│   │   ├── routes/
│   │   │   ├── prediction_bp.py          # Demand forecasting APIs
│   │   │   ├── geospatial_bp.py         # Renewable site APIs
│   │   │   └── distribution_bp.py       # Distribution APIs
│   │   ├── utils/
│   │   │   ├── ml_models.py             # ML models (LSTM, XGBoost, ARIMA)
│   │   │   └── geospatial.py            # GIS analysis
│   │   └── __init__.py                  # Flask app factory
│   ├── requirements.txt
│   ├── run.py
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Charts.jsx               # Recharts components
    │   │   ├── GeoMap.jsx               # Leaflet map
    │   │   └── Navbar.jsx               # Navigation bar
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── DemandPrediction.jsx
    │   │   ├── GeospatialAnalysis.jsx
    │   │   ├── Distribution.jsx
    │   │   └── DataManagement.jsx
    │   ├── utils/
    │   │   └── api.js                   # API client
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

---

## 🔌 API Endpoints Reference

### Prediction Endpoints
```
POST   /api/prediction/forecast
GET    /api/prediction/historical/<region>/<area_name>
POST   /api/prediction/upload-historical
GET    /api/prediction/impact-analysis/<region>
```

### Geospatial Endpoints
```
GET    /api/geospatial/suitable-locations/<resource_type>
POST   /api/geospatial/assess-suitability
POST   /api/geospatial/transmission-corridors
GET    /api/geospatial/renewable-resources
POST   /api/geospatial/renewable-resources
POST   /api/geospatial/capacity-analysis
```

### Distribution Endpoints
```
POST   /api/distribution/allocate-electricity
GET    /api/distribution/area-wise-distribution
POST   /api/distribution/grid-analysis
POST   /api/distribution/minimize-losses
```

---

## 📊 Example API Requests

### Generate Demand Forecast
```json
POST /api/prediction/forecast
{
  "region": "urban",
  "area_name": "Mumbai",
  "days_ahead": 30,
  "model": "ensemble"
}
```

### Identify Renewable Locations
```
GET /api/geospatial/suitable-locations/solar?num_locations=20
```

### Allocate Electricity
```json
POST /api/distribution/allocate-electricity
{
  "total_available_mwh": 8000,
  "areas": [
    {
      "area_name": "Mumbai",
      "region": "urban",
      "predicted_demand_mwh": 2000,
      "priority_level": 8,
      "population": 2000000
    }
  ]
}
```

---

## 🎯 System Capabilities

### ML Models
- **LSTM:** Long Short-Term Memory networks for time series
- **XGBoost:** Gradient boosting for regression
- **ARIMA:** Statistical time series forecasting
- **Ensemble:** Weighted combination of models

### Geospatial Features
- Solar, wind, and hydro site identification
- Suitability scoring based on environmental factors
- Transmission corridor optimization
- Land availability analysis

### Distribution Features
- Priority-based allocation
- Transmission loss calculation
- Grid health monitoring
- Voltage stability analysis

---

## 📝 CSV Data Format for Upload

```csv
region,area_name,consumption_mwh,date,temperature,humidity,wind_speed,solar_radiation,population,industrial_output
urban,Mumbai,1500,2024-01-15T10:00:00Z,32,75,12,180,2000000,50000
rural,Village A,200,2024-01-15T10:00:00Z,28,65,8,150,50000,100
industrial,Industrial Zone,3000,2024-01-15T10:00:00Z,35,80,15,200,10000,75000
```

---

## 🔧 Configuration

### Backend Configuration (backend/.env)
```
FLASK_ENV=development
FLASK_APP=run.py
DATABASE_URL=sqlite:///power_planning.db
SECRET_KEY=your-secret-key-change-in-production
```

### Frontend Configuration
Edit `frontend/src/utils/api.js` to change API base URL if needed.

---

## 🐛 Troubleshooting

### Backend Won't Start
- **Solution:** Install missing packages: `pip install -r requirements.txt`
- **Solution:** Check if port 5000 is in use: `lsof -i :5000` (Mac/Linux)
- **Solution:** Reset database: Delete `power_planning.db`

### Frontend Won't Load
- **Solution:** Install dependencies: `npm install`
- **Solution:** Clear cache: `npm cache clean --force`
- **Solution:** Check if backend is running on port 5000

### CORS Errors
- **Solution:** Ensure Flask-CORS is installed and initialized
- **Solution:** Frontend is configured to proxy API calls

---

## 📈 Next Steps

1. **Upload Sample Data:** Use Data Management page to upload electricity consumption data
2. **Generate Forecasts:** Go to Prediction page and generate demand forecasts
3. **Identify Locations:** Use Geospatial page to find renewable energy sites
4. **Plan Distribution:** Set up allocation strategy in Distribution page

---

## 🎓 Learning Resources

- **ML Models:** Check `backend/app/utils/ml_models.py`
- **API Documentation:** See function docstrings in route files
- **Frontend Components:** Review React components in `frontend/src/`
- **Database Models:** Check `backend/app/models/electricity_data.py`

---

## 📞 Support

For issues or questions:
1. Check the main README.md for detailed information
2. Review API docstrings in source code
3. Check browser console and backend logs for errors
4. Verify all dependencies are installed

---

**Happy Planning! 🌍⚡**
