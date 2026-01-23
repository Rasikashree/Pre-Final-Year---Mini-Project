import React, { useState } from 'react';
import { predictionAPI } from '../utils/api';
import { FaSpinner, FaUpload } from 'react-icons/fa';

const DataManagement = () => {
  const [csvData, setCsvData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [sampleData] = useState([
    {
      region: 'urban',
      area_name: 'Mumbai',
      consumption_mwh: 1500,
      date: new Date().toISOString(),
      temperature: 32,
      humidity: 75,
      wind_speed: 12,
      solar_radiation: 180,
      population: 2000000,
      industrial_output: 50000
    }
  ]);

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        setLoading(true);
        const text = e.target.result;
        const lines = text.split('\n');
        const headers = lines[0].split(',');
        
        const data = lines.slice(1)
          .filter(line => line.trim())
          .map(line => {
            const values = line.split(',');
            return headers.reduce((obj, header, idx) => {
              obj[header.trim()] = isNaN(values[idx]) ? values[idx]?.trim() : parseFloat(values[idx]);
              return obj;
            }, {});
          });

        await predictionAPI.uploadHistoricalData(data);
        setMessage({ type: 'success', text: `Successfully uploaded ${data.length} records` });
        setCsvData(data);
      } catch (error) {
        setMessage({ type: 'error', text: error.message });
      } finally {
        setLoading(false);
      }
    };
    reader.readAsText(file);
  };

  const downloadSampleCSV = () => {
    const headers = ['region', 'area_name', 'consumption_mwh', 'date', 'temperature', 'humidity', 'wind_speed', 'solar_radiation', 'population', 'industrial_output'];
    const csv = [
      headers.join(','),
      'urban,Mumbai,1500,2024-01-15T10:00:00Z,32,75,12,180,2000000,50000',
      'rural,Village A,200,2024-01-15T10:00:00Z,28,65,8,150,50000,100',
      'industrial,Industrial Zone,3000,2024-01-15T10:00:00Z,35,80,15,200,10000,75000'
    ].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'electricity_data_sample.csv';
    a.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Data Management</h1>

        {/* Upload Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6">Upload Historical Data</h2>
          
          <div className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center mb-6">
            <label className="cursor-pointer">
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                disabled={loading}
                className="hidden"
              />
              <div className="flex flex-col items-center">
                <FaUpload className="text-4xl text-blue-600 mb-4" />
                <p className="text-lg font-semibold text-gray-700">Click to upload CSV</p>
                <p className="text-sm text-gray-500">or drag and drop</p>
              </div>
            </label>
          </div>

          <button
            onClick={downloadSampleCSV}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-2 rounded-lg font-semibold transition"
          >
            Download Sample CSV
          </button>
        </div>

        {message && (
          <div className={`rounded-lg p-4 mb-8 ${
            message.type === 'success' 
              ? 'bg-green-50 border border-green-200 text-green-700' 
              : 'bg-red-50 border border-red-200 text-red-700'
          }`}>
            {message.text}
          </div>
        )}

        {/* CSV Format Info */}
        <div className="bg-blue-50 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">CSV Format</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-blue-100">
                <tr>
                  <th className="px-4 py-2 text-left">Column</th>
                  <th className="px-4 py-2 text-left">Type</th>
                  <th className="px-4 py-2 text-left">Description</th>
                  <th className="px-4 py-2 text-left">Example</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="px-4 py-2 font-medium">region</td>
                  <td className="px-4 py-2">String</td>
                  <td className="px-4 py-2">urban, rural, semi-urban, industrial</td>
                  <td className="px-4 py-2">urban</td>
                </tr>
                <tr className="border-t bg-gray-50">
                  <td className="px-4 py-2 font-medium">area_name</td>
                  <td className="px-4 py-2">String</td>
                  <td className="px-4 py-2">Name of the area</td>
                  <td className="px-4 py-2">Mumbai</td>
                </tr>
                <tr className="border-t">
                  <td className="px-4 py-2 font-medium">consumption_mwh</td>
                  <td className="px-4 py-2">Float</td>
                  <td className="px-4 py-2">Electricity consumption in MWh</td>
                  <td className="px-4 py-2">1500.5</td>
                </tr>
                <tr className="border-t bg-gray-50">
                  <td className="px-4 py-2 font-medium">date</td>
                  <td className="px-4 py-2">ISO String</td>
                  <td className="px-4 py-2">Date and time in ISO format</td>
                  <td className="px-4 py-2">2024-01-15T10:00:00Z</td>
                </tr>
                <tr className="border-t">
                  <td className="px-4 py-2 font-medium">temperature</td>
                  <td className="px-4 py-2">Float</td>
                  <td className="px-4 py-2">Temperature in Celsius</td>
                  <td className="px-4 py-2">32</td>
                </tr>
                <tr className="border-t bg-gray-50">
                  <td className="px-4 py-2 font-medium">humidity</td>
                  <td className="px-4 py-2">Float</td>
                  <td className="px-4 py-2">Humidity percentage</td>
                  <td className="px-4 py-2">75</td>
                </tr>
                <tr className="border-t">
                  <td className="px-4 py-2 font-medium">wind_speed</td>
                  <td className="px-4 py-2">Float</td>
                  <td className="px-4 py-2">Wind speed in km/h</td>
                  <td className="px-4 py-2">12</td>
                </tr>
                <tr className="border-t bg-gray-50">
                  <td className="px-4 py-2 font-medium">solar_radiation</td>
                  <td className="px-4 py-2">Float</td>
                  <td className="px-4 py-2">Solar radiation in W/m²</td>
                  <td className="px-4 py-2">180</td>
                </tr>
                <tr className="border-t">
                  <td className="px-4 py-2 font-medium">population</td>
                  <td className="px-4 py-2">Integer</td>
                  <td className="px-4 py-2">Population of the area</td>
                  <td className="px-4 py-2">2000000</td>
                </tr>
                <tr className="border-t bg-gray-50">
                  <td className="px-4 py-2 font-medium">industrial_output</td>
                  <td className="px-4 py-2">Float</td>
                  <td className="px-4 py-2">Industrial output in millions</td>
                  <td className="px-4 py-2">50000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Preview */}
        {csvData && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Data Preview</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left">Region</th>
                    <th className="px-4 py-2 text-left">Area</th>
                    <th className="px-4 py-2 text-left">Consumption (MWh)</th>
                    <th className="px-4 py-2 text-left">Temperature (°C)</th>
                    <th className="px-4 py-2 text-left">Humidity (%)</th>
                  </tr>
                </thead>
                <tbody>
                  {csvData.slice(0, 10).map((row, idx) => (
                    <tr key={idx} className="border-t hover:bg-gray-50">
                      <td className="px-4 py-2">{row.region}</td>
                      <td className="px-4 py-2">{row.area_name}</td>
                      <td className="px-4 py-2">{row.consumption_mwh}</td>
                      <td className="px-4 py-2">{row.temperature}</td>
                      <td className="px-4 py-2">{row.humidity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <p className="text-sm text-gray-500 mt-4">
              Showing 1-10 of {csvData.length} records
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataManagement;
