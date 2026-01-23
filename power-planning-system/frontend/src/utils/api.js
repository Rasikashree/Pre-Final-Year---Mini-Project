import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Prediction endpoints
export const predictionAPI = {
  forecastDemand: (region, areaName, daysAhead = 30, model = 'ensemble') =>
    api.post('/prediction/forecast', {
      region,
      area_name: areaName,
      days_ahead: daysAhead,
      model,
    }),

  getHistoricalData: (region, areaName) =>
    api.get(`/prediction/historical/${region}/${areaName}`),

  uploadHistoricalData: (data) =>
    api.post('/prediction/upload-historical', data),

  analyzeUrbanRuralImpact: (region) =>
    api.get(`/prediction/impact-analysis/${region}`),
};

// Geospatial endpoints
export const geospatialAPI = {
  getSuitableLocations: (resourceType, numLocations = 20) =>
    api.get(`/geospatial/suitable-locations/${resourceType}`, {
      params: { num_locations: numLocations },
    }),

  assessLocationSuitability: (latitude, longitude, resourceType, solarRadiation, windSpeed, elevation) =>
    api.post('/geospatial/assess-suitability', {
      latitude,
      longitude,
      resource_type: resourceType,
      solar_radiation: solarRadiation,
      wind_speed: windSpeed,
      elevation,
    }),

  identifyTransmissionCorridors: (sources, demandCenters) =>
    api.post('/geospatial/transmission-corridors', {
      sources,
      demand_centers: demandCenters,
    }),

  getRenewableResources: () =>
    api.get('/geospatial/renewable-resources'),

  addRenewableResource: (resourceData) =>
    api.post('/geospatial/renewable-resources', resourceData),

  analyzeCapacity: (predictedDemandMwh, renewableCapacityMw, days = 30) =>
    api.post('/geospatial/capacity-analysis', {
      predicted_demand_mwh: predictedDemandMwh,
      renewable_capacity_mw: renewableCapacityMw,
      days,
    }),
};

// Distribution endpoints
export const distributionAPI = {
  allocateElectricity: (totalAvailableMwh, areas) =>
    api.post('/distribution/allocate-electricity', {
      total_available_mwh: totalAvailableMwh,
      areas,
    }),

  getDistributionPlan: (areaName) =>
    api.get(`/distribution/distribution-plan/${areaName}`),

  analyzeGrid: (areaName, totalLoadMw, availableCapacityMw, voltageStability = 98.5) =>
    api.post('/distribution/grid-analysis', {
      area_name: areaName,
      total_load_mw: totalLoadMw,
      available_capacity_mw: availableCapacityMw,
      voltage_stability: voltageStability,
    }),

  getAreaWiseDistribution: () =>
    api.get('/distribution/area-wise-distribution'),

  minimizeTransmissionLosses: (sources, demandCenters) =>
    api.post('/distribution/minimize-losses', {
      sources,
      demand_centers: demandCenters,
    }),
};

export default api;
