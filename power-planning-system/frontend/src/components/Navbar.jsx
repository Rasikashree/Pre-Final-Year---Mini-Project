import React from 'react';
import { FaHome, FaChartLine, FaMapMarkerAlt, FaExchangeAlt, FaDatabase } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold flex items-center gap-2">
            <FaChartLine /> Power Planning System
          </Link>
          
          <ul className="flex gap-6 items-center">
            <li>
              <Link to="/" className="hover:text-blue-200 transition flex items-center gap-1">
                <FaHome /> Home
              </Link>
            </li>
            <li>
              <Link to="/prediction" className="hover:text-blue-200 transition flex items-center gap-1">
                <FaChartLine /> Prediction
              </Link>
            </li>
            <li>
              <Link to="/geospatial" className="hover:text-blue-200 transition flex items-center gap-1">
                <FaMapMarkerAlt /> Geospatial
              </Link>
            </li>
            <li>
              <Link to="/distribution" className="hover:text-blue-200 transition flex items-center gap-1">
                <FaExchangeAlt /> Distribution
              </Link>
            </li>
            <li>
              <Link to="/data-management" className="hover:text-blue-200 transition flex items-center gap-1">
                <FaDatabase /> Data
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
