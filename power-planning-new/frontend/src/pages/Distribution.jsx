import React, { useState, useEffect } from 'react';
import Charts from '../components/Charts';
import { endpoints } from '../utils/api';

function Distribution() {
  const [distribution, setDistribution] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDistribution();
  }, []);

  const fetchDistribution = async () => {
    try {
      setLoading(true);
      const response = await endpoints.getDistribution();
      setDistribution(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load distribution data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Power Distribution</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {distribution.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Distribution Network</h2>
          <Charts data={distribution} chartType="bar" />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold mb-2">Network Status</h3>
          <p className="text-gray-600">Distribution network metrics and analysis</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold mb-2">Optimization</h3>
          <p className="text-gray-600">Power distribution optimization recommendations</p>
        </div>
      </div>
    </div>
  );
}

export default Distribution;
