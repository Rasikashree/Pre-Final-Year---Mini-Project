# Quick Start Guide

## Project Created: Power Planning System (React + Flask)

Your new project is ready in: `d:\Class Work\Mini Project\power-planning-new\`

## 📋 Project Structure

```
power-planning-new/
├── frontend/           (React - Port 3000)
│   ├── src/
│   │   ├── components/ (Reusable components)
│   │   ├── pages/      (Page components)
│   │   ├── utils/      (API helpers)
│   │   └── App.jsx
│   └── package.json
├── backend/            (Flask - Port 5000)
│   ├── app/
│   │   ├── models/     (Data models)
│   │   ├── routes/     (API endpoints)
│   │   └── utils/      (ML & Geospatial)
│   ├── run.py
│   └── requirements.txt
├── start.bat           (Windows launcher)
└── start.sh            (Linux/Mac launcher)
```

## 🚀 Quick Start

### Windows:
1. Double-click `start.bat` in the project root
   - This automatically opens two terminals for backend and frontend
   - Backend will run on http://localhost:5000
   - Frontend will run on http://localhost:3000

### Linux/Mac:
```bash
cd power-planning-new
bash start.sh
```

### Manual Start:
**Terminal 1 (Backend):**
```bash
cd backend
pip install -r requirements.txt
python run.py
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm install
npm run dev
```

## 📱 Pages Available

- **Home** - Dashboard overview
- **Demand Prediction** - ML-based electricity demand forecasting
- **Geospatial Analysis** - Map visualization with Leaflet
- **Distribution** - Power distribution network analysis
- **Data Management** - Upload and manage CSV/Excel files

## 🔌 API Endpoints

```
Health Check:        GET  /api/health
Predictions:         GET  /api/predictions
Create Prediction:   POST /api/predictions
Geospatial Data:     GET  /api/geospatial
Distribution:        GET  /api/distribution
Data Management:     GET  /api/data
Upload Data:         POST /api/data/upload
```

## 🛠️ Technologies

**Frontend:**
- React 18.2 with Vite
- React Router for navigation
- Tailwind CSS for styling
- Recharts for data visualization
- React Leaflet for maps
- Axios for API calls

**Backend:**
- Flask 2.3 with CORS
- Pandas for data processing
- NumPy & Scikit-learn for ML
- Sample prediction models

## ✅ Features

- ✅ Full React component structure
- ✅ Flask REST API with CORS
- ✅ Map visualization (Leaflet)
- ✅ Chart visualization (Recharts)
- ✅ Data upload functionality
- ✅ Responsive Tailwind design
- ✅ API integration ready

## 📝 Next Steps

1. Run the application using start.bat (Windows) or start.sh (Linux/Mac)
2. Open http://localhost:3000 in your browser
3. Test different pages to see sample data
4. Customize the components and API endpoints as needed
5. Add your own data and models

## 🐛 Troubleshooting

**Frontend not loading?**
- Make sure port 3000 is available
- Check if npm is installed: `npm --version`

**Backend errors?**
- Ensure Python 3.7+ is installed
- Check if pip packages installed: `pip list | grep Flask`
- Make sure port 5000 is available

**CORS errors?**
- Backend has CORS enabled for all origins
- Check console for detailed error messages

---

Happy coding! 🎉
