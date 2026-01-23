from app import db
from datetime import datetime

class ElectricityData(db.Model):
    """Historical electricity consumption data"""
    __tablename__ = 'electricity_data'
    
    id = db.Column(db.Integer, primary_key=True)
    region = db.Column(db.String(100), nullable=False)  # rural, urban, semi-urban, industrial
    area_name = db.Column(db.String(100), nullable=False)
    consumption_mwh = db.Column(db.Float, nullable=False)  # MWh
    date = db.Column(db.DateTime, nullable=False)
    temperature = db.Column(db.Float)  # Celsius
    humidity = db.Column(db.Float)  # Percentage
    wind_speed = db.Column(db.Float)  # km/h
    solar_radiation = db.Column(db.Float)  # W/m2
    population = db.Column(db.Integer)
    industrial_output = db.Column(db.Float)  # in millions
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'region': self.region,
            'area_name': self.area_name,
            'consumption_mwh': self.consumption_mwh,
            'date': self.date.isoformat(),
            'temperature': self.temperature,
            'humidity': self.humidity,
            'wind_speed': self.wind_speed,
            'solar_radiation': self.solar_radiation,
            'population': self.population,
            'industrial_output': self.industrial_output
        }


class DemandForecast(db.Model):
    """Electricity demand predictions"""
    __tablename__ = 'demand_forecasts'
    
    id = db.Column(db.Integer, primary_key=True)
    region = db.Column(db.String(100), nullable=False)
    area_name = db.Column(db.String(100), nullable=False)
    forecast_date = db.Column(db.DateTime, nullable=False)
    predicted_demand_mwh = db.Column(db.Float, nullable=False)
    confidence_interval_lower = db.Column(db.Float)
    confidence_interval_upper = db.Column(db.Float)
    model_used = db.Column(db.String(50))  # LSTM, XGBoost, ARIMA
    forecast_horizon = db.Column(db.String(20))  # short-term, long-term
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'region': self.region,
            'area_name': self.area_name,
            'forecast_date': self.forecast_date.isoformat(),
            'predicted_demand_mwh': self.predicted_demand_mwh,
            'confidence_interval_lower': self.confidence_interval_lower,
            'confidence_interval_upper': self.confidence_interval_upper,
            'model_used': self.model_used,
            'forecast_horizon': self.forecast_horizon
        }


class RenewableResource(db.Model):
    """Renewable energy resources and potential locations"""
    __tablename__ = 'renewable_resources'
    
    id = db.Column(db.Integer, primary_key=True)
    location_name = db.Column(db.String(100), nullable=False)
    latitude = db.Column(db.Float, nullable=False)
    longitude = db.Column(db.Float, nullable=False)
    resource_type = db.Column(db.String(50), nullable=False)  # solar, wind, hydro
    capacity_mw = db.Column(db.Float, nullable=False)
    annual_generation_mwh = db.Column(db.Float)
    suitability_score = db.Column(db.Float)  # 0-100
    land_area_sq_km = db.Column(db.Float)
    distance_to_grid_km = db.Column(db.Float)
    environmental_impact = db.Column(db.String(50))  # low, medium, high
    status = db.Column(db.String(50), default='identified')  # identified, planned, operational
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'location_name': self.location_name,
            'latitude': self.latitude,
            'longitude': self.longitude,
            'resource_type': self.resource_type,
            'capacity_mw': self.capacity_mw,
            'annual_generation_mwh': self.annual_generation_mwh,
            'suitability_score': self.suitability_score,
            'land_area_sq_km': self.land_area_sq_km,
            'distance_to_grid_km': self.distance_to_grid_km,
            'environmental_impact': self.environmental_impact,
            'status': self.status
        }


class ElectricityDistribution(db.Model):
    """Electricity distribution plan"""
    __tablename__ = 'electricity_distribution'
    
    id = db.Column(db.Integer, primary_key=True)
    area_name = db.Column(db.String(100), nullable=False)
    region = db.Column(db.String(100), nullable=False)
    allocation_mwh = db.Column(db.Float, nullable=False)
    demand_mwh = db.Column(db.Float, nullable=False)
    priority_level = db.Column(db.Integer)  # 1-10 (10 being highest)
    transmission_loss_percent = db.Column(db.Float)
    grid_reliability_percent = db.Column(db.Float)
    planned_date = db.Column(db.DateTime, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'area_name': self.area_name,
            'region': self.region,
            'allocation_mwh': self.allocation_mwh,
            'demand_mwh': self.demand_mwh,
            'priority_level': self.priority_level,
            'transmission_loss_percent': self.transmission_loss_percent,
            'grid_reliability_percent': self.grid_reliability_percent,
            'planned_date': self.planned_date.isoformat()
        }
