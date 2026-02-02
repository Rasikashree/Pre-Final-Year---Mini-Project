import React from 'react';

function Home() {
  return (
    <div className="space-y-12">
      <div className="text-center py-12 bg-white rounded-lg shadow">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          Power Planning System
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Advanced electricity demand prediction and distribution analysis
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-bold text-blue-600 mb-2">📊 Demand Prediction</h2>
          <p className="text-gray-600">
            Predict electricity demand using machine learning models
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-bold text-blue-600 mb-2">🗺️ Geospatial Analysis</h2>
          <p className="text-gray-600">
            Analyze spatial distribution and geographic patterns
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-bold text-blue-600 mb-2">⚡ Distribution Network</h2>
          <p className="text-gray-600">
            Optimize power distribution networks
          </p>
        </div>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
        <h3 className="text-lg font-bold text-blue-900 mb-2">Quick Start</h3>
        <ul className="text-blue-800 space-y-2">
          <li>• Upload your electricity data via Data Management</li>
          <li>• View predictions in Demand Prediction section</li>
          <li>• Analyze spatial distribution with Geospatial Analysis</li>
          <li>• Optimize distribution with Distribution module</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
