import csv
import random
import math
from datetime import datetime, timedelta
import os

class DemandPredictor:
    def __init__(self):
        self.predictions = []
    
    def predict(self, timeframe='24h'):
        """Generate demand predictions"""
        hours = 24 if timeframe == '24h' else 168
        predictions = []
        
        for i in range(hours):
            timestamp = (datetime.now() + timedelta(hours=i)).isoformat()
            # Simple sinusoidal prediction using math library
            base_demand = 50
            variation = 30 * math.sin(i / 24 * 2 * math.pi)
            noise = random.gauss(0, 3)
            demand = max(0, base_demand + variation + noise)
            
            predictions.append({
                'name': f'Hour {i+1}',
                'value': round(demand, 2)
            })
        
        self.predictions = predictions
        return predictions
    
    def get_latest_predictions(self):
        """Get latest predictions or generate new ones"""
        if not self.predictions:
            return self.predict()
        return self.predictions
    
    def get_prediction(self, pred_id):
        """Get specific prediction by ID"""
        if 0 <= pred_id < len(self.predictions):
            return self.predictions[pred_id]
        return None


class DemandForecastingModel:
    """Advanced ML-based electricity demand forecasting"""
    
    def __init__(self):
        self.historical_data = []
        self.load_data()
    
    def load_data(self):
        """Load historical electricity demand data"""
        data_path = os.path.join(os.path.dirname(__file__), '..', '..', 'data', 'historical_demand_trends.csv')
        try:
            with open(data_path, 'r', encoding='utf-8') as file:
                reader = csv.DictReader(file)
                self.historical_data = list(reader)
        except FileNotFoundError:
            self.historical_data = []
    
    def predict_future_demand(self, state, area_type, months_ahead=12):
        """Predict future electricity demand using time series analysis"""
        # Filter historical data for the specific state and area type
        relevant_data = [
            row for row in self.historical_data 
            if row['state'] == state and row['area_type'] == area_type
        ]
        
        if not relevant_data:
            return self._generate_sample_predictions(state, area_type, months_ahead)
        
        # Calculate trend and seasonality
        demands = [float(row['electricity_demand_mw']) for row in relevant_data[-12:]]
        avg_demand = sum(demands) / len(demands) if demands else 1000
        
        # Apply growth rate based on area type
        growth_rates = {
            'Urban': 1.08,  # 8% annual growth
            'Semi-Urban': 1.06,  # 6% annual growth
            'Rural': 1.04,  # 4% annual growth
            'Industrial': 1.10  # 10% annual growth
        }
        growth_rate = growth_rates.get(area_type, 1.05)
        
        predictions = []
        for i in range(months_ahead):
            # Apply seasonal variation
            seasonal_factor = 1 + 0.15 * math.sin((i % 12) / 12 * 2 * math.pi)
            # Apply growth trend
            trend_factor = growth_rate ** (i / 12)
            # Add random variation
            random_factor = 1 + random.gauss(0, 0.03)
            
            predicted_demand = avg_demand * seasonal_factor * trend_factor * random_factor
            
            predictions.append({
                'month': i + 1,
                'demand_mw': round(predicted_demand, 2),
                'confidence_level': 0.85 - (i * 0.02)  # Decreasing confidence
            })
        
        return predictions
    
    def _generate_sample_predictions(self, state, area_type, months_ahead):
        """Generate sample predictions when no historical data available"""
        base_demands = {
            'Urban': 5000,
            'Semi-Urban': 1500,
            'Rural': 800,
            'Industrial': 3000
        }
        base = base_demands.get(area_type, 1000)
        
        predictions = []
        for i in range(months_ahead):
            seasonal = 1 + 0.15 * math.sin((i % 12) / 12 * 2 * math.pi)
            growth = 1.05 ** (i / 12)
            noise = 1 + random.gauss(0, 0.03)
            
            predictions.append({
                'month': i + 1,
                'demand_mw': round(base * seasonal * growth * noise, 2),
                'confidence_level': 0.85 - (i * 0.02)
            })
        
        return predictions
    
    def predict_regional_demand(self, months_ahead=12):
        """Predict demand for all major regions"""
        regions = [
            ('Maharashtra', 'Urban'),
            ('Maharashtra', 'Semi-Urban'),
            ('Maharashtra', 'Rural'),
            ('Gujarat', 'Urban'),
            ('Gujarat', 'Rural'),
            ('Tamil Nadu', 'Urban'),
            ('Karnataka', 'Urban'),
            ('Rajasthan', 'Semi-Urban'),
        ]
        
        regional_predictions = {}
        for state, area_type in regions:
            key = f"{state}_{area_type}"
            regional_predictions[key] = self.predict_future_demand(state, area_type, months_ahead)
        
        return regional_predictions
    
    def analyze_urban_rural_impact(self):
        """Analyze impact of urban/industrial demand on rural electricity"""
        urban_demand = sum([
            float(row['electricity_demand_mw']) 
            for row in self.historical_data 
            if row['area_type'] in ['Urban', 'Industrial']
        ])
        
        rural_demand = sum([
            float(row['electricity_demand_mw']) 
            for row in self.historical_data 
            if row['area_type'] == 'Rural'
        ])
        
        total_demand = urban_demand + rural_demand
        
        return {
            'urban_industrial_demand_mw': round(urban_demand, 2),
            'rural_demand_mw': round(rural_demand, 2),
            'total_demand_mw': round(total_demand, 2),
            'urban_percentage': round((urban_demand / total_demand * 100) if total_demand > 0 else 0, 2),
            'rural_percentage': round((rural_demand / total_demand * 100) if total_demand > 0 else 0, 2),
            'imbalance_ratio': round(urban_demand / rural_demand if rural_demand > 0 else 0, 2),
            'rural_shortage_risk': 'High' if (urban_demand / rural_demand) > 8 else 'Medium' if (urban_demand / rural_demand) > 5 else 'Low'
        }


class RenewableEnergyPlanner:
    """Plan renewable energy infrastructure"""
    
    def __init__(self):
        self.land_data = []
        self.load_land_data()
    
    def load_land_data(self):
        """Load free land and renewable suitability data"""
        data_path = os.path.join(os.path.dirname(__file__), '..', '..', 'data', 'india_free_land_renewable.csv')
        try:
            with open(data_path, 'r', encoding='utf-8') as file:
                reader = csv.DictReader(file)
                self.land_data = list(reader)
        except FileNotFoundError:
            self.land_data = []
    
    def identify_suitable_locations(self, infrastructure_type='solar', min_suitability=0.75):
        """
        Identify suitable locations for renewable energy infrastructure
        infrastructure_type: 'solar', 'wind', 'grid'
        """
        suitable_locations = []
        
        for location in self.land_data:
            suitability = float(location.get('suitability_score', 0))
            
            if suitability < min_suitability:
                continue
            
            if infrastructure_type == 'solar':
                solar_potential = float(location.get('solar_potential_gwh_year', 0))
                if solar_potential > 5000:  # Minimum threshold
                    suitable_locations.append({
                        'state': location['state'],
                        'district': location['district'],
                        'latitude': float(location['latitude']),
                        'longitude': float(location['longitude']),
                        'free_land_sq_km': float(location['free_land_sq_km']),
                        'solar_potential_gwh_year': solar_potential,
                        'suitability_score': suitability,
                        'infrastructure_type': 'Solar Power Plant'
                    })
            
            elif infrastructure_type == 'wind':
                wind_potential = float(location.get('wind_potential_mw', 0))
                if wind_potential > 1500:  # Minimum threshold
                    suitable_locations.append({
                        'state': location['state'],
                        'district': location['district'],
                        'latitude': float(location['latitude']),
                        'longitude': float(location['longitude']),
                        'free_land_sq_km': float(location['free_land_sq_km']),
                        'wind_potential_mw': wind_potential,
                        'suitability_score': suitability,
                        'infrastructure_type': 'Wind Power Plant'
                    })
            
            elif infrastructure_type == 'grid':
                grid_distance = float(location.get('grid_distance_km', 999))
                if grid_distance < 100:  # Close to existing grid
                    suitable_locations.append({
                        'state': location['state'],
                        'district': location['district'],
                        'latitude': float(location['latitude']),
                        'longitude': float(location['longitude']),
                        'free_land_sq_km': float(location['free_land_sq_km']),
                        'grid_distance_km': grid_distance,
                        'suitability_score': suitability,
                        'infrastructure_type': 'Power Grid Expansion'
                    })
        
        # Sort by suitability score
        suitable_locations.sort(key=lambda x: x['suitability_score'], reverse=True)
        return suitable_locations[:15]  # Top 15 locations
    
    def calculate_renewable_capacity(self, locations):
        """Calculate total renewable energy generation capacity"""
        total_solar = sum([loc.get('solar_potential_gwh_year', 0) for loc in locations if 'solar_potential_gwh_year' in loc])
        total_wind = sum([loc.get('wind_potential_mw', 0) for loc in locations if 'wind_potential_mw' in loc])
        
        return {
            'total_solar_gwh_year': round(total_solar, 2),
            'total_wind_mw': round(total_wind, 2),
            'equivalent_households_solar': int(total_solar * 1000 / 10),  # Assuming 10 MWh per household
            'co2_reduction_tons_year': int(total_solar * 0.7 * 1000)  # 0.7 kg CO2 per kWh
        }


class DistributionOptimizer:
    """Optimize electricity distribution"""
    
    def optimize_distribution(self, demand_data, generation_capacity):
        """Optimize electricity distribution based on demand and capacity"""
        
        allocation = {
            'Urban': {
                'demand_mw': demand_data.get('urban_demand', 5000),
                'allocated_mw': 0,
                'priority': 2
            },
            'Semi-Urban': {
                'demand_mw': demand_data.get('semi_urban_demand', 1500),
                'allocated_mw': 0,
                'priority': 2
            },
            'Rural': {
                'demand_mw': demand_data.get('rural_demand', 800),
                'allocated_mw': 0,
                'priority': 1  # Highest priority
            },
            'Industrial': {
                'demand_mw': demand_data.get('industrial_demand', 3000),
                'allocated_mw': 0,
                'priority': 3
            }
        }
        
        total_demand = sum([area['demand_mw'] for area in allocation.values()])
        total_capacity = generation_capacity
        
        # Allocate based on priority
        remaining_capacity = total_capacity
        
        # Priority 1: Rural areas (ensure minimum allocation)
        for area_type, data in allocation.items():
            if data['priority'] == 1:
                data['allocated_mw'] = min(data['demand_mw'], remaining_capacity)
                remaining_capacity -= data['allocated_mw']
        
        # Priority 2 & 3: Proportional allocation
        for priority in [2, 3]:
            priority_demand = sum([data['demand_mw'] for data in allocation.values() if data['priority'] == priority])
            for area_type, data in allocation.items():
                if data['priority'] == priority and priority_demand > 0:
                    ratio = data['demand_mw'] / priority_demand
                    data['allocated_mw'] = min(data['demand_mw'], ratio * remaining_capacity)
        
        # Calculate metrics
        for area_type, data in allocation.items():
            data['fulfillment_percentage'] = round((data['allocated_mw'] / data['demand_mw'] * 100) if data['demand_mw'] > 0 else 100, 2)
            data['shortage_mw'] = round(max(0, data['demand_mw'] - data['allocated_mw']), 2)
        
        return allocation
