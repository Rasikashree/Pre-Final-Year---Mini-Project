import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import DemandPrediction from './pages/DemandPrediction';
import GeospatialAnalysis from './pages/GeospatialAnalysis';
import Distribution from './pages/Distribution';
import DataManagement from './pages/DataManagement';
import './index.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/prediction" element={<DemandPrediction />} />
            <Route path="/geospatial" element={<GeospatialAnalysis />} />
            <Route path="/distribution" element={<Distribution />} />
            <Route path="/data-management" element={<DataManagement />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
