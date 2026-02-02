import React, { useState, useEffect } from 'react';
import GeoMap from '../components/GeoMap';
import { endpoints } from '../utils/api';

function GeospatialAnalysis() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchGeospatialData();
  }, []);

  const fetchGeospatialData = async () => {
    try {
      setLoading(true);
      const response = await endpoints.getGeospatialData();
      setData(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load geospatial data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Convert data to markers for map
  const markers = data.map((item) => ({
    lat: item.latitude || 20,
    lng: item.longitude || 0,
    name: item.name || 'Location',
  }));

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Geospatial Analysis</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold mb-4">Distribution Map</h2>
        <GeoMap markers={markers} />
      </div>

      {data.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Location Data</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Latitude</th>
                  <th className="px-4 py-2">Longitude</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-2">{item.name}</td>
                    <td className="px-4 py-2">{item.latitude}</td>
                    <td className="px-4 py-2">{item.longitude}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default GeospatialAnalysis;
