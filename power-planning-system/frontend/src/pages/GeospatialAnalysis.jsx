import React, { useState } from 'react';
import { geospatialAPI } from '../utils/api';
import GeoMap from '../components/GeoMap';
import { CapacityAnalysisChart } from '../components/Charts';
import { FaSpinner } from 'react-icons/fa';

const GeospatialAnalysis = () => {
  const [resourceType, setResourceType] = useState('solar');
  const [numLocations, setNumLocations] = useState(20);
  const [locations, setLocations] = useState([]);
  const [capacityAnalysis, setCapacityAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Form states for suitability assessment
  const [latitude, setLatitude] = useState(20.5937);
  const [longitude, setLongitude] = useState(78.9629);
  const [suitabilityResult, setSuitabilityResult] = useState(null);

  const handleIdentifyLocations = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await geospatialAPI.getSuitableLocations(resourceType, numLocations);
      setLocations(response.data.locations);
    } catch (err) {
      setError(err.response?.data?.error || 'Error identifying locations');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAssessSuitability = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await geospatialAPI.assessLocationSuitability(
        latitude,
        longitude,
        resourceType,
        200,  // solar_radiation
        12,   // wind_speed
        500   // elevation
      );
      setSuitabilityResult(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Error assessing suitability');
    } finally {
      setLoading(false);
    }
  };

  const handleCapacityAnalysis = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await geospatialAPI.analyzeCapacity(5000, 1000, 30);
      setCapacityAnalysis(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Error analyzing capacity');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Geospatial Analysis</h1>

        {/* Location Identification */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">Identify Suitable Locations</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Resource Type</label>
              <select
                value={resourceType}
                onChange={(e) => setResourceType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="solar">Solar</option>
                <option value="wind">Wind</option>
                <option value="hydro">Hydro</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Number of Locations</label>
              <input
                type="number"
                value={numLocations}
                onChange={(e) => setNumLocations(parseInt(e.target.value))}
                min="5"
                max="100"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <button
            onClick={handleIdentifyLocations}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-2 rounded-lg font-semibold transition flex items-center gap-2"
          >
            {loading && <FaSpinner className="animate-spin" />}
            Identify Locations
          </button>
        </div>

        {/* Map View */}
        {locations.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">
              Suitable {resourceType.charAt(0).toUpperCase() + resourceType.slice(1)} Locations ({locations.length})
            </h2>
            <GeoMap locations={locations} />

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left">Location</th>
                    <th className="px-4 py-2 text-left">Capacity (MW)</th>
                    <th className="px-4 py-2 text-left">Suitability Score</th>
                    <th className="px-4 py-2 text-left">Land Area (sq km)</th>
                    <th className="px-4 py-2 text-left">Distance to Grid (km)</th>
                  </tr>
                </thead>
                <tbody>
                  {locations.slice(0, 10).map((loc, idx) => (
                    <tr key={idx} className="border-t hover:bg-gray-50">
                      <td className="px-4 py-2">{loc.location_name}</td>
                      <td className="px-4 py-2">{loc.capacity_mw.toFixed(1)}</td>
                      <td className="px-4 py-2">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-green-500 h-2 rounded-full"
                              style={{ width: `${loc.suitability_score}%` }}
                            />
                          </div>
                          {loc.suitability_score.toFixed(1)}
                        </div>
                      </td>
                      <td className="px-4 py-2">{loc.land_area_sq_km.toFixed(1)}</td>
                      <td className="px-4 py-2">{loc.distance_to_grid_km.toFixed(1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Suitability Assessment */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">Assess Location Suitability</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Latitude</label>
              <input
                type="number"
                value={latitude}
                onChange={(e) => setLatitude(parseFloat(e.target.value))}
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Longitude</label>
              <input
                type="number"
                value={longitude}
                onChange={(e) => setLongitude(parseFloat(e.target.value))}
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <button
            onClick={handleAssessSuitability}
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-8 py-2 rounded-lg font-semibold transition flex items-center gap-2"
          >
            {loading && <FaSpinner className="animate-spin" />}
            Assess Suitability
          </button>

          {suitabilityResult && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-gray-600">Suitability Score</p>
              <p className="text-3xl font-bold text-blue-600">
                {suitabilityResult.suitability_score.toFixed(1)}/100
              </p>
              <p className={`text-lg font-semibold mt-2 ${suitabilityResult.status === 'Highly Suitable' ? 'text-green-600' : 'text-yellow-600'}`}>
                {suitabilityResult.status}
              </p>
            </div>
          )}
        </div>

        {/* Capacity Analysis */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">Capacity Analysis</h2>
          
          <button
            onClick={handleCapacityAnalysis}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white px-8 py-2 rounded-lg font-semibold transition flex items-center gap-2 mb-6"
          >
            {loading && <FaSpinner className="animate-spin" />}
            Analyze Capacity
          </button>

          {capacityAnalysis && (
            <div>
              <CapacityAnalysisChart data={capacityAnalysis} />
              
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-red-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm">Total Demand</p>
                  <p className="text-2xl font-bold text-red-600">
                    {capacityAnalysis.predicted_demand_mw_average.toFixed(2)} MW
                  </p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm">Renewable Output</p>
                  <p className="text-2xl font-bold text-green-600">
                    {capacityAnalysis.estimated_renewable_output_mw.toFixed(2)} MW
                  </p>
                </div>
                <div className={`p-4 rounded-lg ${capacityAnalysis.adequacy_status === 'Adequate' ? 'bg-green-50' : 'bg-red-50'}`}>
                  <p className="text-gray-600 text-sm">Status</p>
                  <p className={`text-2xl font-bold ${capacityAnalysis.adequacy_status === 'Adequate' ? 'text-green-600' : 'text-red-600'}`}>
                    {capacityAnalysis.adequacy_status}
                  </p>
                  {capacityAnalysis.additional_capacity_needed_mw > 0 && (
                    <p className="text-sm text-red-600 mt-2">
                      Additional {capacityAnalysis.additional_capacity_needed_mw.toFixed(2)} MW needed
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-6 text-red-700">
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

export default GeospatialAnalysis;
