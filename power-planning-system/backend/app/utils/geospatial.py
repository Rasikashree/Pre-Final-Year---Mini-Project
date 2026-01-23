import numpy as np
import geopandas as gpd
from shapely.geometry import Point, Polygon
import pandas as pd


class GeospatialAnalyzer:
    """Geospatial analysis for renewable energy site identification"""
    
    def __init__(self):
        self.india_bounds = {
            'north': 35.5,
            'south': 8.4,
            'east': 97.25,
            'west': 68.7
        }
    
    def generate_suitable_locations(self, resource_type='solar', num_locations=20):
        """
        Generate suitable locations for renewable energy infrastructure
        
        Args:
            resource_type: 'solar', 'wind', or 'hydro'
            num_locations: Number of suitable locations to identify
            
        Returns:
            GeoDataFrame with suitable locations
        """
        np.random.seed(42)
        
        if resource_type == 'solar':
            # Solar plants prefer areas with high solar radiation
            # Better in western and central India
            lats = np.random.uniform(15, 30, num_locations)
            lons = np.random.uniform(72, 82, num_locations)
            suitability = np.random.uniform(75, 95, num_locations)
            capacity = np.random.uniform(50, 200, num_locations)
            
        elif resource_type == 'wind':
            # Wind farms prefer coastal and high elevation areas
            lats = np.random.uniform(13, 25, num_locations)
            lons = np.random.uniform(70, 78, num_locations)
            suitability = np.random.uniform(70, 92, num_locations)
            capacity = np.random.uniform(100, 300, num_locations)
            
        else:  # hydro
            # Hydro better in mountain regions and river valleys
            lats = np.random.uniform(28, 35, num_locations)
            lons = np.random.uniform(75, 95, num_locations)
            suitability = np.random.uniform(65, 85, num_locations)
            capacity = np.random.uniform(50, 150, num_locations)
        
        geometry = [Point(lon, lat) for lat, lon in zip(lats, lons)]
        
        locations_data = {
            'location_name': [f'{resource_type.capitalize()} Site {i+1}' 
                             for i in range(num_locations)],
            'latitude': lats,
            'longitude': lons,
            'resource_type': resource_type,
            'capacity_mw': capacity,
            'suitability_score': suitability,
            'land_area_sq_km': np.random.uniform(50, 500, num_locations),
            'distance_to_grid_km': np.random.uniform(10, 100, num_locations),
            'geometry': geometry
        }
        
        gdf = gpd.GeoDataFrame(locations_data, crs='EPSG:4326')
        return gdf
    
    def assess_suitability(self, latitude, longitude, resource_type='solar', 
                          solar_radiation=None, wind_speed=None, elevation=None):
        """
        Assess suitability of a location for renewable energy
        
        Args:
            latitude: Location latitude
            longitude: Location longitude
            resource_type: Type of renewable resource
            solar_radiation: Solar radiation in W/m2
            wind_speed: Wind speed in km/h
            elevation: Elevation in meters
            
        Returns:
            Suitability score (0-100)
        """
        score = 50  # Base score
        
        # Check if within India bounds
        if not (self.india_bounds['south'] <= latitude <= self.india_bounds['north'] and
                self.india_bounds['west'] <= longitude <= self.india_bounds['east']):
            return 0
        
        if resource_type == 'solar' and solar_radiation:
            # Higher radiation is better
            score += min((solar_radiation / 250) * 40, 40)
        
        elif resource_type == 'wind' and wind_speed:
            # Wind speed between 6-12 m/s (22-43 km/h) is ideal
            wind_m_s = wind_speed / 3.6
            if 6 <= wind_m_s <= 12:
                score += 40
            elif 4 <= wind_m_s < 6 or 12 < wind_m_s <= 15:
                score += 20
        
        elif resource_type == 'hydro' and elevation:
            # Higher elevation better for hydro
            if elevation > 1500:
                score += 40
            elif elevation > 500:
                score += 25
        
        return min(score, 100)
    
    def identify_transmission_corridors(self, source_locations, demand_centers):
        """
        Identify optimal transmission corridors between sources and demand
        
        Args:
            source_locations: GeoDataFrame of renewable sources
            demand_centers: GeoDataFrame of demand centers
            
        Returns:
            DataFrame with corridor information
        """
        corridors = []
        
        for _, source in source_locations.iterrows():
            for _, demand in demand_centers.iterrows():
                # Calculate distance (simplified Haversine)
                lat1, lon1 = source.latitude, source.longitude
                lat2, lon2 = demand.latitude, demand.longitude
                
                distance = np.sqrt((lat2-lat1)**2 + (lon2-lon1)**2) * 111  # km
                
                corridors.append({
                    'source': source['location_name'],
                    'destination': demand['area_name'],
                    'distance_km': distance,
                    'capacity_mw': source['capacity_mw'],
                    'transmission_loss_percent': min(0.5 + (distance * 0.1), 15)
                })
        
        return pd.DataFrame(corridors).sort_values('transmission_loss_percent')
    
    def calculate_coverage_area(self, center_lat, center_lon, plant_capacity_mw):
        """
        Calculate service coverage area for a power plant
        
        Args:
            center_lat: Latitude of plant
            center_lon: Longitude of plant
            plant_capacity_mw: Plant capacity in MW
            
        Returns:
            Coverage radius in km
        """
        # Average coverage: ~10 km per 100 MW
        coverage_radius = (plant_capacity_mw / 100) * 10
        return coverage_radius
    
    def analyze_land_availability(self, region_polygon, exclude_urban=True, 
                                  exclude_protected=True):
        """
        Analyze free and suitable land in a region
        
        Args:
            region_polygon: Polygon of region
            exclude_urban: Whether to exclude urban areas
            exclude_protected: Whether to exclude protected areas
            
        Returns:
            Available land area in sq km
        """
        # Simplified analysis - in real scenario would use actual land cover data
        # Assume 60% of region is available if urban excluded
        # Assume 40% if both urban and protected areas excluded
        
        region_area = region_polygon.area if hasattr(region_polygon, 'area') else 10000
        
        if exclude_urban and exclude_protected:
            available_percent = 0.40
        elif exclude_urban:
            available_percent = 0.55
        else:
            available_percent = 0.70
        
        return region_area * available_percent
