# API TESTING GUIDE

## 🚀 Base URL
```
Backend: http://localhost:5000
Frontend: http://localhost:3001
```

## 📡 All Available APIs

### 1. Health Check
**Purpose:** Verify backend is running

```bash
GET http://localhost:5000/api/health
```

**Response:**
```json
{
  "status": "healthy"
}
```

---

## 🔮 PREDICTION APIs

### 1.1 Get Basic Predictions (Hourly)
**Purpose:** Get 24-hour electricity demand predictions

```bash
GET http://localhost:5000/api/predictions
```

**Response:**
```json
[
  {"name": "Hour 1", "value": 55.23},
  {"name": "Hour 2", "value": 62.45},
  ...
]
```

### 1.2 Create New Predictions
**Purpose:** Generate new predictions with custom timeframe

```bash
POST http://localhost:5000/api/predictions
Content-Type: application/json

{
  "timeframe": "24h"
}
```

**Response:**
```json
[
  {"name": "Hour 1", "value": 55.23},
  ...
]
```

### 1.3 Get Regional Predictions ⭐NEW
**Purpose:** Get ML-based regional demand forecasts

```bash
GET http://localhost:5000/api/predictions/regional?months=12
```

**Query Parameters:**
- `months` (optional): Number of months to predict (default: 12)

**Response:**
```json
{
  "Maharashtra_Urban": [
    {"month": 1, "demand_mw": 10580, "confidence_level": 0.85},
    {"month": 2, "demand_mw": 10850, "confidence_level": 0.83},
    ...
  ],
  "Gujarat_Urban": [...],
  ...
}
```

### 1.4 Get State-Specific Prediction ⭐NEW
**Purpose:** Get detailed forecast for specific state and area type

```bash
GET http://localhost:5000/api/predictions/state/Maharashtra/Urban?months=12
```

**URL Parameters:**
- `state`: State name (Maharashtra, Gujarat, Tamil Nadu, etc.)
- `area_type`: Urban, Semi-Urban, Rural, or Industrial
- `months`: Number of months ahead

**Response:**
```json
[
  {"month": 1, "demand_mw": 10580, "confidence_level": 0.85},
  {"month": 2, "demand_mw": 10850, "confidence_level": 0.83},
  {"month": 3, "demand_mw": 11020, "confidence_level": 0.81},
  ...
]
```

### 1.5 Get Urban-Rural Impact Analysis ⭐NEW
**Purpose:** Analyze impact of urban demand on rural electricity

```bash
GET http://localhost:5000/api/predictions/impact-analysis
```

**Response:**
```json
{
  "urban_industrial_demand_mw": 45000.50,
  "rural_demand_mw": 5500.25,
  "total_demand_mw": 50500.75,
  "urban_percentage": 89.11,
  "rural_percentage": 10.89,
  "imbalance_ratio": 8.18,
  "rural_shortage_risk": "High"
}
```

**Risk Levels:**
- `High`: Imbalance ratio > 8 (Rural shortage likely)
- `Medium`: Imbalance ratio 5-8
- `Low`: Imbalance ratio < 5

---

## 🗺️ GEOSPATIAL APIs

### 2.1 Get All Geospatial Data
**Purpose:** Get electricity demand locations with coordinates

```bash
GET http://localhost:5000/api/geospatial
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Mumbai, Maharashtra",
    "latitude": 19.0760,
    "longitude": 72.8777,
    "demand": 3200,
    "area_type": "Urban",
    "state": "Maharashtra"
  },
  ...
]
```

### 2.2 Get Renewable Energy Sites ⭐NEW
**Purpose:** Identify suitable locations for solar/wind/grid infrastructure

```bash
GET http://localhost:5000/api/geospatial/renewable-sites?type=solar&min_suitability=0.75
```

**Query Parameters:**
- `type`: solar | wind | grid
- `min_suitability`: 0.0 to 1.0 (default: 0.75)

**Response (Solar):**
```json
[
  {
    "state": "Rajasthan",
    "district": "Jaisalmer",
    "latitude": 26.9157,
    "longitude": 70.9083,
    "free_land_sq_km": 3800,
    "solar_potential_gwh_year": 12500,
    "suitability_score": 0.92,
    "infrastructure_type": "Solar Power Plant"
  },
  ...
]
```

**Response (Wind):**
```json
[
  {
    "state": "Gujarat",
    "district": "Kutch",
    "latitude": 23.7337,
    "longitude": 69.8597,
    "free_land_sq_km": 4200,
    "wind_potential_mw": 5200,
    "suitability_score": 0.85,
    "infrastructure_type": "Wind Power Plant"
  },
  ...
]
```

**Response (Grid):**
```json
[
  {
    "state": "Haryana",
    "district": "Mahendragarh",
    "latitude": 28.2830,
    "longitude": 76.1470,
    "free_land_sq_km": 1350,
    "grid_distance_km": 55,
    "suitability_score": 0.79,
    "infrastructure_type": "Power Grid Expansion"
  },
  ...
]
```

### 2.3 Calculate Renewable Capacity ⭐NEW
**Purpose:** Calculate total generation capacity from selected locations

```bash
POST http://localhost:5000/api/geospatial/renewable-capacity
Content-Type: application/json

{
  "locations": [
    {"solar_potential_gwh_year": 12500},
    {"solar_potential_gwh_year": 11200},
    {"wind_potential_mw": 4500}
  ]
}
```

**Response:**
```json
{
  "total_solar_gwh_year": 23700,
  "total_wind_mw": 4500,
  "equivalent_households_solar": 2370000,
  "co2_reduction_tons_year": 16590000
}
```

---

## ⚡ DISTRIBUTION APIs

### 3.1 Get Distribution Data
**Purpose:** Get current distribution network data

```bash
GET http://localhost:5000/api/distribution
```

**Response:**
```json
[
  {"name": "Rural", "value": 800, "type": "demand"},
  {"name": "Urban", "value": 5000, "type": "demand"},
  {"name": "Semi-Urban", "value": 1500, "type": "demand"},
  {"name": "Industrial", "value": 3000, "type": "demand"}
]
```

### 3.2 Optimize Distribution ⭐NEW
**Purpose:** Optimize electricity allocation across regions

```bash
POST http://localhost:5000/api/distribution/optimize
Content-Type: application/json

{
  "demand": {
    "urban_demand": 5000,
    "semi_urban_demand": 1500,
    "rural_demand": 800,
    "industrial_demand": 3000
  },
  "capacity": 10000
}
```

**Response:**
```json
{
  "Urban": {
    "demand_mw": 5000,
    "allocated_mw": 4545.45,
    "priority": 2,
    "fulfillment_percentage": 90.91,
    "shortage_mw": 454.55
  },
  "Semi-Urban": {
    "demand_mw": 1500,
    "allocated_mw": 1363.64,
    "priority": 2,
    "fulfillment_percentage": 90.91,
    "shortage_mw": 136.36
  },
  "Rural": {
    "demand_mw": 800,
    "allocated_mw": 800,
    "priority": 1,
    "fulfillment_percentage": 100.0,
    "shortage_mw": 0.0
  },
  "Industrial": {
    "demand_mw": 3000,
    "allocated_mw": 3290.91,
    "priority": 3,
    "fulfillment_percentage": 100.0,
    "shortage_mw": 0.0
  }
}
```

### 3.3 Get Allocation Summary ⭐NEW
**Purpose:** Get current electricity allocation summary

```bash
GET http://localhost:5000/api/distribution/allocation-summary
```

**Response:**
```json
{
  "Urban": {...},
  "Semi-Urban": {...},
  "Rural": {...},
  "Industrial": {...}
}
```

---

## 📊 DATA MANAGEMENT APIs

### 4.1 Get All Data
**Purpose:** Get all electricity data

```bash
GET http://localhost:5000/api/data
```

**Response:**
```json
[
  {"id": 1, "name": "Sample Data 1", "date": "2024-01-15"},
  {"id": 2, "name": "Sample Data 2", "date": "2024-01-16"}
]
```

### 4.2 Upload Data File
**Purpose:** Upload CSV/Excel file

```bash
POST http://localhost:5000/api/data/upload
Content-Type: multipart/form-data

Form Data:
- file: [your_file.csv]
```

**Response:**
```json
{
  "message": "File uploaded successfully",
  "filename": "your_file.csv"
}
```

---

## 🧪 Testing with cURL

### Test Basic Prediction
```bash
curl http://localhost:5000/api/predictions
```

### Test Regional Forecast
```bash
curl "http://localhost:5000/api/predictions/regional?months=6"
```

### Test State Forecast
```bash
curl "http://localhost:5000/api/predictions/state/Maharashtra/Urban?months=12"
```

### Test Impact Analysis
```bash
curl http://localhost:5000/api/predictions/impact-analysis
```

### Test Solar Sites
```bash
curl "http://localhost:5000/api/geospatial/renewable-sites?type=solar&min_suitability=0.80"
```

### Test Wind Sites
```bash
curl "http://localhost:5000/api/geospatial/renewable-sites?type=wind&min_suitability=0.75"
```

### Test Distribution Optimization
```bash
curl -X POST http://localhost:5000/api/distribution/optimize \
  -H "Content-Type: application/json" \
  -d '{
    "demand": {
      "urban_demand": 5000,
      "semi_urban_demand": 1500,
      "rural_demand": 800,
      "industrial_demand": 3000
    },
    "capacity": 10000
  }'
```

---

## 🧪 Testing with Python

```python
import requests

BASE_URL = "http://localhost:5000/api"

# Test regional predictions
response = requests.get(f"{BASE_URL}/predictions/regional?months=12")
print(response.json())

# Test renewable sites
response = requests.get(f"{BASE_URL}/geospatial/renewable-sites?type=solar")
print(response.json())

# Test distribution optimization
data = {
    "demand": {
        "urban_demand": 5000,
        "semi_urban_demand": 1500,
        "rural_demand": 800,
        "industrial_demand": 3000
    },
    "capacity": 10000
}
response = requests.post(f"{BASE_URL}/distribution/optimize", json=data)
print(response.json())
```

---

## 🧪 Testing with Postman

1. **Import Collection:** Create new collection "Power Planning APIs"
2. **Add Environment Variable:** 
   - `base_url` = `http://localhost:5000/api`
3. **Create Requests:**
   - GET Regional Predictions: `{{base_url}}/predictions/regional?months=12`
   - GET Solar Sites: `{{base_url}}/geospatial/renewable-sites?type=solar`
   - POST Optimize: `{{base_url}}/distribution/optimize`

---

## ✅ Expected Results Summary

### Demand Prediction
- 24-hour forecasts: ✅
- Regional forecasts: ✅
- State-specific: ✅
- Impact analysis: ✅

### Renewable Planning
- Solar sites (15+): ✅
- Wind sites (10+): ✅
- Grid locations: ✅
- Capacity calculation: ✅

### Distribution
- Optimization: ✅
- Priority allocation: ✅
- Shortage tracking: ✅

---

## 🐛 Troubleshooting

**Issue: Connection Refused**
- Solution: Ensure backend is running on port 5000

**Issue: CORS Error**
- Solution: Flask-CORS is enabled, restart backend

**Issue: Empty Response**
- Solution: Check if CSV files exist in `backend/data/`

**Issue: 500 Error**
- Solution: Check backend terminal for Python errors

---

**All APIs are fully functional and ready for testing!** 🚀
