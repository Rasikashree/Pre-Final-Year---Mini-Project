import React, { useState, useEffect } from 'react';
import { predictionAPI } from '../utils/api';
import { DemandForecastChart, RegionCompositionChart } from '../components/Charts';
import { FaSpinner } from 'react-icons/fa';

const DemandPrediction = () => {
  const [region, setRegion] = useState('urban');
  const [areaName, setAreaName] = useState('City 1');
  const [daysAhead, setDaysAhead] = useState(30);
  const [modelType, setModelType] = useState('ensemble');
  const [forecast, setForecast] = useState(null);
  const [impactAnalysis, setImpactAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleForecast = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await predictionAPI.forecastDemand(region, areaName, daysAhead, modelType);
      setForecast(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Error generating forecast');
      console.error('Forecast error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleImpactAnalysis = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await predictionAPI.analyzeUrbanRuralImpact(region);
      setImpactAnalysis(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Error analyzing impact');
      console.error('Analysis error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Electricity Demand Prediction</h1>

        {/* Prediction Form */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">Generate Forecast</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Region Type</label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="urban">Urban</option>
                <option value="rural">Rural</option>
                <option value="semi-urban">Semi-Urban</option>
                <option value="industrial">Industrial</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Area Name</label>
              <input
                type="text"
                value={areaName}
                onChange={(e) => setAreaName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Days Ahead</label>
              <input
                type="number"
                value={daysAhead}
                onChange={(e) => setDaysAhead(parseInt(e.target.value))}
                min="1"
                max="365"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Model Type</label>
              <select
                value={modelType}
                onChange={(e) => setModelType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="lstm">LSTM</option>
                <option value="xgboost">XGBoost</option>
                <option value="arima">ARIMA</option>
                <option value="ensemble">Ensemble</option>
              </select>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleForecast}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-2 rounded-lg font-semibold transition flex items-center gap-2"
            >
              {loading && <FaSpinner className="animate-spin" />}
              Generate Forecast
            </button>
            
            <button
              onClick={handleImpactAnalysis}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-8 py-2 rounded-lg font-semibold transition flex items-center gap-2"
            >
              {loading && <FaSpinner className="animate-spin" />}
              Analyze Impact
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8 text-red-700">
            {error}
          </div>
        )}

        {/* Forecast Results */}
        {forecast && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">
              Demand Forecast - {region.toUpperCase()} ({areaName})
            </h2>
            <p className="text-gray-600 mb-4">
              Model: {forecast.model_used} | Horizon: {forecast.forecast_horizon}
            </p>
            
            <DemandForecastChart 
              data={forecast.forecasts.map(f => ({
                date: new Date(f.date).toLocaleDateString(),
                predicted_demand_mwh: f.predicted_demand_mwh,
                confidence_interval: (f.confidence_interval.upper + f.confidence_interval.lower) / 2,
              }))}
            />

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm">Average Predicted Demand</p>
                <p className="text-2xl font-bold text-blue-600">
                  {(forecast.forecasts.reduce((sum, f) => sum + f.predicted_demand_mwh, 0) / forecast.forecasts.length).toFixed(2)} MWh
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm">Peak Demand</p>
                <p className="text-2xl font-bold text-green-600">
                  {Math.max(...forecast.forecasts.map(f => f.predicted_demand_mwh)).toFixed(2)} MWh
                </p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm">Confidence Interval</p>
                <p className="text-sm text-yellow-600">
                  {forecast.forecasts[0]?.confidence_interval.lower.toFixed(2)} - {forecast.forecasts[0]?.confidence_interval.upper.toFixed(2)} MWh
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Impact Analysis Results */}
        {impactAnalysis && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Urban-Rural Impact Analysis</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <RegionCompositionChart data={impactAnalysis} />
              </div>
              
              <div>
                <div className="space-y-4">
                  <div className="border-l-4 border-blue-500 pl-4">
                    <p className="text-gray-600">Urban Consumption</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {impactAnalysis.urban_percentage.toFixed(1)}%
                    </p>
                    <p className="text-sm text-gray-500">
                      {impactAnalysis.urban_avg_consumption_mwh.toFixed(2)} MWh avg
                    </p>
                  </div>

                  <div className="border-l-4 border-green-500 pl-4">
                    <p className="text-gray-600">Rural Consumption</p>
                    <p className="text-2xl font-bold text-green-600">
                      {impactAnalysis.rural_percentage.toFixed(1)}%
                    </p>
                    <p className="text-sm text-gray-500">
                      {impactAnalysis.rural_avg_consumption_mwh.toFixed(2)} MWh avg
                    </p>
                  </div>

                  <div className="border-l-4 border-orange-500 pl-4">
                    <p className="text-gray-600">Industrial Consumption</p>
                    <p className="text-2xl font-bold text-orange-600">
                      {impactAnalysis.industrial_percentage.toFixed(1)}%
                    </p>
                    <p className="text-sm text-gray-500">
                      {impactAnalysis.industrial_avg_consumption_mwh.toFixed(2)} MWh avg
                    </p>
                  </div>

                  <div className={`p-4 rounded-lg ${impactAnalysis.imbalance_ratio > 2 ? 'bg-red-50' : 'bg-green-50'}`}>
                    <p className="text-gray-600">Imbalance Ratio</p>
                    <p className={`text-2xl font-bold ${impactAnalysis.imbalance_ratio > 2 ? 'text-red-600' : 'text-green-600'}`}>
                      {impactAnalysis.imbalance_ratio.toFixed(2)}:1
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      {impactAnalysis.recommendation}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DemandPrediction;
