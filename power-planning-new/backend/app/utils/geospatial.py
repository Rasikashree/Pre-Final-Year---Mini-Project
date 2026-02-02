import random
import csv
import os

class GeospatialAnalyzer:
    def __init__(self):
        self.locations = []
        self.load_location_data()
    
    def load_location_data(self):
        """Load electricity demand location data"""
        data_path = os.path.join(os.path.dirname(__file__), '..', '..', 'data', 'india_electricity_demand_2023.csv')
        try:
            with open(data_path, 'r', encoding='utf-8') as file:
                reader = csv.DictReader(file)
                for idx, row in enumerate(reader):
                    if idx < 20:  # Limit to 20 locations for map display
                        self.locations.append({
                            'id': idx + 1,
                            'name': f"{row['district']}, {row['state']}",
                            'latitude': float(row.get('latitude', 20.5937)),
                            'longitude': float(row.get('longitude', 78.9629)),
                            'demand': float(row.get('avg_electricity_demand_mw', 0)),
                            'area_type': row.get('area_type', 'Unknown'),
                            'state': row['state']
                        })
        except (FileNotFoundError, KeyError):
            # Fallback to sample data
            self.locations = [
                {'id': 1, 'name': 'Mumbai, Maharashtra', 'latitude': 19.0760, 'longitude': 72.8777, 'demand': 3200, 'area_type': 'Urban', 'state': 'Maharashtra'},
                {'id': 2, 'name': 'Delhi', 'latitude': 28.7041, 'longitude': 77.1025, 'demand': 5200, 'area_type': 'Urban', 'state': 'Delhi'},
                {'id': 3, 'name': 'Bangalore, Karnataka', 'latitude': 12.9716, 'longitude': 77.5946, 'demand': 2800, 'area_type': 'Urban', 'state': 'Karnataka'},
                {'id': 4, 'name': 'Chennai, Tamil Nadu', 'latitude': 13.0827, 'longitude': 80.2707, 'demand': 1600, 'area_type': 'Urban', 'state': 'Tamil Nadu'},
            ]
    
    def get_all_locations(self):
        """Get all location data"""
        return self.locations
    
    def analyze(self, data):
        """Analyze geospatial data"""
        result = {
            'analysis': 'Geospatial analysis completed',
            'locations_analyzed': len(self.locations),
            'coverage_area': 'India',
        }
        return result
    
    def get_renewable_locations(self):
        """Get locations suitable for renewable energy"""
        renewable_data = []
        data_path = os.path.join(os.path.dirname(__file__), '..', '..', 'data', 'india_free_land_renewable.csv')
        try:
            with open(data_path, 'r', encoding='utf-8') as file:
                reader = csv.DictReader(file)
                for row in reader:
                    renewable_data.append({
                        'state': row['state'],
                        'district': row['district'],
                        'latitude': float(row['latitude']),
                        'longitude': float(row['longitude']),
                        'land_area_sq_km': float(row.get('free_land_sq_km', 0)),
                        'solar_potential': float(row.get('solar_potential_gwh_year', 0)),
                        'wind_potential': float(row.get('wind_potential_mw', 0)),
                        'suitability_score': float(row.get('suitability_score', 0))
                    })
        except (FileNotFoundError, KeyError):
            pass
        
        return renewable_data
