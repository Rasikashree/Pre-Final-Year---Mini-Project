import React, { useState } from 'react';
import { distributionAPI } from '../utils/api';
import { RegionalDistributionChart } from '../components/Charts';
import { FaSpinner } from 'react-icons/fa';

const Distribution = () => {
  const [totalAvailable, setTotalAvailable] = useState(8000);
  const [areas, setAreas] = useState([
    { area_name: 'Mumbai', region: 'urban', predicted_demand_mwh: 2000, priority_level: 8, population: 2000000 },
    { area_name: 'Village A', region: 'rural', predicted_demand_mwh: 500, priority_level: 6, population: 50000 },
    { area_name: 'Industrial Zone', region: 'industrial', predicted_demand_mwh: 3000, priority_level: 9, population: 10000 },
  ]);
  const [allocation, setAllocation] = useState(null);
  const [gridAnalysis, setGridAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAllocate = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await distributionAPI.allocateElectricity(totalAvailable, areas);
      setAllocation(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Error allocating electricity');
      console.error('Allocation error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGridAnalysis = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await distributionAPI.analyzeGrid('Mumbai', 450, 600, 98.5);
      setGridAnalysis(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Error analyzing grid');
    } finally {
      setLoading(false);
    }
  };

  const updateArea = (index, field, value) => {
    const newAreas = [...areas];
    newAreas[index][field] = field === 'priority_level' ? parseInt(value) : value;
    setAreas(newAreas);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Electricity Distribution</h1>

        {/* Allocation Settings */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">Allocation Configuration</h2>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-600 mb-2">Total Available Supply (MWh)</label>
            <input
              type="number"
              value={totalAvailable}
              onChange={(e) => setTotalAvailable(parseFloat(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <h3 className="text-lg font-semibold text-gray-700 mb-4">Areas to Supply</h3>
          <div className="space-y-4 mb-6">
            {areas.map((area, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-5 gap-4 p-4 bg-gray-50 rounded-lg">
                <input
                  type="text"
                  value={area.area_name}
                  onChange={(e) => updateArea(idx, 'area_name', e.target.value)}
                  placeholder="Area Name"
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
                <select
                  value={area.region}
                  onChange={(e) => updateArea(idx, 'region', e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="urban">Urban</option>
                  <option value="rural">Rural</option>
                  <option value="industrial">Industrial</option>
                  <option value="semi-urban">Semi-Urban</option>
                </select>
                <input
                  type="number"
                  value={area.predicted_demand_mwh}
                  onChange={(e) => updateArea(idx, 'predicted_demand_mwh', parseFloat(e.target.value))}
                  placeholder="Demand (MWh)"
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
                <input
                  type="number"
                  value={area.priority_level}
                  onChange={(e) => updateArea(idx, 'priority_level', e.target.value)}
                  min="1"
                  max="10"
                  placeholder="Priority"
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
                <button
                  onClick={() => setAreas(areas.filter((_, i) => i !== idx))}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={() => setAreas([...areas, { area_name: 'New Area', region: 'urban', predicted_demand_mwh: 500, priority_level: 5, population: 100000 }])}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold mb-6"
          >
            + Add Area
          </button>

          <button
            onClick={handleAllocate}
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-8 py-2 rounded-lg font-semibold transition flex items-center gap-2"
          >
            {loading && <FaSpinner className="animate-spin" />}
            Calculate Allocation
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8 text-red-700">
            {error}
          </div>
        )}

        {/* Allocation Results */}
        {allocation && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-700 mb-6">Allocation Results</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm">Available Supply</p>
                <p className="text-2xl font-bold text-blue-600">
                  {allocation.total_available_mwh.toFixed(0)} MWh
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm">Total Demand</p>
                <p className="text-2xl font-bold text-green-600">
                  {allocation.total_demand_mwh.toFixed(0)} MWh
                </p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm">Total Allocated</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {allocation.total_allocated_mwh.toFixed(0)} MWh
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm">Efficiency</p>
                <p className="text-2xl font-bold text-purple-600">
                  {allocation.allocation_efficiency.toFixed(1)}%
                </p>
              </div>
            </div>

            <RegionalDistributionChart data={allocation.allocations} />

            <div className="mt-8 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left">Area</th>
                    <th className="px-4 py-2 text-left">Region</th>
                    <th className="px-4 py-2 text-left">Demand (MWh)</th>
                    <th className="px-4 py-2 text-left">Allocation (MWh)</th>
                    <th className="px-4 py-2 text-left">Fulfillment %</th>
                    <th className="px-4 py-2 text-left">Grid Reliability %</th>
                  </tr>
                </thead>
                <tbody>
                  {allocation.allocations.map((item, idx) => (
                    <tr key={idx} className="border-t hover:bg-gray-50">
                      <td className="px-4 py-2 font-medium">{item.area_name}</td>
                      <td className="px-4 py-2">{item.region}</td>
                      <td className="px-4 py-2">{item.demand_mwh.toFixed(0)}</td>
                      <td className="px-4 py-2">{item.allocation_mwh.toFixed(0)}</td>
                      <td className="px-4 py-2">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${item.fulfillment_percent >= 100 ? 'bg-green-500' : 'bg-orange-500'}`}
                              style={{ width: `${Math.min(item.fulfillment_percent, 100)}%` }}
                            />
                          </div>
                          {item.fulfillment_percent.toFixed(1)}%
                        </div>
                      </td>
                      <td className="px-4 py-2">{item.grid_reliability_percent.toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Grid Analysis */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">Grid Health Analysis</h2>
          
          <button
            onClick={handleGridAnalysis}
            disabled={loading}
            className="bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white px-8 py-2 rounded-lg font-semibold transition flex items-center gap-2 mb-6"
          >
            {loading && <FaSpinner className="animate-spin" />}
            Analyze Grid
          </button>

          {gridAnalysis && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm">Capacity Utilization</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {gridAnalysis.capacity_utilization_percent.toFixed(1)}%
                  </p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm">Safety Margin</p>
                  <p className="text-2xl font-bold text-green-600">
                    {gridAnalysis.safety_margin_mw.toFixed(0)} MW
                  </p>
                </div>
                <div className={`p-4 rounded-lg ${gridAnalysis.grid_health_status === 'Healthy' ? 'bg-green-50' : gridAnalysis.grid_health_status === 'Caution' ? 'bg-yellow-50' : 'bg-red-50'}`}>
                  <p className="text-gray-600 text-sm">Grid Status</p>
                  <p className={`text-2xl font-bold ${gridAnalysis.grid_health_status === 'Healthy' ? 'text-green-600' : gridAnalysis.grid_health_status === 'Caution' ? 'text-yellow-600' : 'text-red-600'}`}>
                    {gridAnalysis.grid_health_status}
                  </p>
                </div>
              </div>

              {gridAnalysis.recommendations.length > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">Recommendations:</h3>
                  <ul className="list-disc list-inside space-y-1 text-blue-800">
                    {gridAnalysis.recommendations.map((rec, idx) => (
                      <li key={idx}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Distribution;
