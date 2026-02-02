import React, { useState, useEffect } from 'react';
import Charts from '../components/Charts';
import { endpoints } from '../utils/api';

function DemandPrediction() {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPredictions();
  }, []);

  const fetchPredictions = async () => {
    try {
      setLoading(true);
      const response = await endpoints.getPredictions();
      setPredictions(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load predictions. Make sure backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePredict = async () => {
    try {
      setLoading(true);
      const response = await endpoints.predictDemand({
        timeframe: '24h',
      });
      setPredictions(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to generate predictions');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Demand Prediction</h1>

      <div className="bg-white rounded-lg shadow-md p-6">
        <button
          onClick={handlePredict}
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? 'Loading...' : 'Generate Predictions'}
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {predictions.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Prediction Results</h2>
          <Charts data={predictions} chartType="line" />
        </div>
      )}

      {!loading && predictions.length === 0 && !error && (
        <div className="bg-gray-100 text-gray-600 text-center py-8 rounded">
          No predictions available. Click "Generate Predictions" to start.
        </div>
      )}
    </div>
  );
}

export default DemandPrediction;
