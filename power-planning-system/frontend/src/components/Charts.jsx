import React from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export const DemandForecastChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <div className="text-gray-500">No forecast data available</div>;
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line
          type="monotone"
          dataKey="predicted_demand_mwh"
          stroke="#8884d8"
          name="Predicted Demand (MWh)"
          dot={false}
        />
        <Line
          type="monotone"
          dataKey="confidence_interval"
          stroke="#82ca9d"
          name="Confidence Interval"
          strokeDasharray="5 5"
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export const RegionalDistributionChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <div className="text-gray-500">No distribution data available</div>;
  }

  const chartData = data.map(item => ({
    name: item.region || item.area_name,
    allocation: item.allocation_mwh || item.total_allocation_mwh,
    demand: item.demand_mwh || item.total_demand_mwh,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="allocation" fill="#8884d8" name="Allocation (MWh)" />
        <Bar dataKey="demand" fill="#82ca9d" name="Demand (MWh)" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export const RegionCompositionChart = ({ data }) => {
  if (!data) {
    return <div className="text-gray-500">No data available</div>;
  }

  const chartData = [
    { name: 'Urban', value: data.urban_percentage || 0 },
    { name: 'Rural', value: data.rural_percentage || 0 },
    { name: 'Industrial', value: data.industrial_percentage || 0 },
    { name: 'Semi-Urban', value: 100 - (data.urban_percentage || 0) - (data.rural_percentage || 0) - (data.industrial_percentage || 0) },
  ];

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c'];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, value }) => `${name}: ${value.toFixed(1)}%`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
};

export const CapacityAnalysisChart = ({ data }) => {
  if (!data) {
    return <div className="text-gray-500">No capacity data available</div>;
  }

  const chartData = [
    {
      name: 'Capacity Analysis',
      demand: data.predicted_demand_mw_average || 0,
      supply: data.estimated_renewable_output_mw || 0,
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="demand" fill="#ff7c7c" name="Demand (MW)" />
        <Bar dataKey="supply" fill="#82ca9d" name="Supply (MW)" />
      </BarChart>
    </ResponsiveContainer>
  );
};
