import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold">
            ⚡ Power Planning System
          </Link>
          <div className="flex gap-6">
            <Link to="/" className="hover:text-blue-200">
              Home
            </Link>
            <Link to="/prediction" className="hover:text-blue-200">
              Demand Prediction
            </Link>
            <Link to="/geospatial" className="hover:text-blue-200">
              Geospatial Analysis
            </Link>
            <Link to="/distribution" className="hover:text-blue-200">
              Distribution
            </Link>
            <Link to="/data-management" className="hover:text-blue-200">
              Data Management
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
