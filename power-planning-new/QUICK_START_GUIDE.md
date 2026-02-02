# ⚡ QUICK START - Power Planning System

## 🚀 Run the Application (3 Steps)

### Step 1: Start Backend
```powershell
cd "D:\Class Work\Mini Project\power-planning-new\backend"
python run.py
```
✅ Backend will run on **http://localhost:5000**

### Step 2: Start Frontend (New Terminal)
```powershell
cd "D:\Class Work\Mini Project\power-planning-new\frontend"
npm run dev
```
✅ Frontend will run on **http://localhost:3001**

### Step 3: Open Browser
```
http://localhost:3001
```

---

## 📊 Test the Key Features

### 1. Urban-Rural Impact Analysis
```powershell
Invoke-WebRequest -Uri "http://localhost:5000/api/predictions/impact-analysis" -UseBasicParsing | Select-Object -ExpandProperty Content
```

**Result:** Shows imbalance ratio: 7.65, Rural shortage risk: Medium

### 2. Find Top Solar Locations
```powershell
Invoke-WebRequest -Uri "http://localhost:5000/api/geospatial/renewable-sites?type=solar&min_suitability=0.85" -UseBasicParsing | Select-Object -ExpandProperty Content
```

**Result:** Top 6 solar sites (Jaisalmer, Barmer, Bikaner, etc.)

### 3. Optimize Distribution
```powershell
$body = @{
    demand = @{
        urban_demand = 5000
        semi_urban_demand = 1500
        rural_demand = 800
        industrial_demand = 3000
    }
    capacity = 10000
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/distribution/optimize" -Method POST -Body $body -ContentType "application/json" -UseBasicParsing | Select-Object -ExpandProperty Content
```

**Result:** Rural gets 100% fulfillment, others 90%+

---

## 📁 Important Files

### Data Files (backend/data/)
- `india_electricity_demand_2023.csv` - 60 records
- `india_free_land_renewable.csv` - 35 locations
- `historical_demand_trends.csv` - 5 years data

### Documentation
- `PROJECT_COMPLETE.md` - Full summary
- `PROJECT_DOCUMENTATION.md` - Technical docs
- `DATASETS_GUIDE.md` - Data reference
- `API_TESTING_GUIDE.md` - API documentation

---

## ✅ Verify Everything Works

### Check Backend Health
```
http://localhost:5000/api/health
```
Should return: `{"status": "healthy"}`

### Check Frontend Pages
Navigate through:
1. Home - Dashboard
2. Demand Prediction - ML forecasts
3. Geospatial Analysis - Maps
4. Distribution - Optimization
5. Data Management - Upload

---

## 🎯 Key Results to Show

1. **Demand Forecasting:** 12-month predictions with 85% confidence
2. **Solar Sites:** 6 locations with 60,000+ GWh/year potential
3. **Wind Sites:** 10 locations with 30,000+ MW potential
4. **Distribution:** 100% rural fulfillment guaranteed
5. **Impact:** 105M tons CO₂ reduction potential

---

## 📈 Project Stats

- **Lines of Code:** 1,400+
- **Data Records:** 155
- **States Covered:** 21
- **API Endpoints:** 12
- **ML Models:** 4
- **Documentation:** 4 guides

---

## 🏆 What Makes This Project Strong

✅ Solves real India electricity problem
✅ Complete ML implementation
✅ Real datasets from Indian geography
✅ Full-stack (React + Flask)
✅ GIS & map integration
✅ Professional documentation
✅ Production-ready code

---

**Everything is ready to run and demonstrate!** 🚀

Start the servers and open http://localhost:3001
