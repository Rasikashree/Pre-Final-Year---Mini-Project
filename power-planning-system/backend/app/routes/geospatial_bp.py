from flask import Blueprint, request, jsonify
from app import db
from app.models.electricity_data import RenewableResource
from app.utils.geospatial import GeospatialAnalyzer
import pandas as pd
import numpy as np

bp = Blueprint('geospatial', __name__, url_prefix='/api/geospatial')

geo_analyzer = GeospatialAnalyzer()


@bp.route('/suitable-locations/<resource_type>', methods=['GET'])
def get_suitable_locations(resource_type):
    """
    Identify suitable locations for renewable energy infrastructure
    
    Query params:
    - num_locations: Number of locations to return (default: 20)
    - limit_state: Filter by Indian state (optional)
    """
    try:
        num_locations = request.args.get('num_locations', 20, type=int)
        
        # Generate suitable locations
        gdf = geo_analyzer.generate_suitable_locations(resource_type, num_locations)
        
        # Convert to dictionary format
        locations = []
        for _, row in gdf.iterrows():
            locations.append({
                'location_name': row['location_name'],
                'latitude': float(row['latitude']),
                'longitude': float(row['longitude']),
                'resource_type': row['resource_type'],
                'capacity_mw': float(row['capacity_mw']),
                'suitability_score': float(row['suitability_score']),
                'land_area_sq_km': float(row['land_area_sq_km']),
                'distance_to_grid_km': float(row['distance_to_grid_km'])
            })
        
        return jsonify({
            'resource_type': resource_type,
            'num_locations': len(locations),
            'locations': locations
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/assess-suitability', methods=['POST'])
def assess_location_suitability():
    """
    Assess suitability of a location for renewable energy
    
    Request JSON:
    {
        "latitude": 20.5,
        "longitude": 78.5,
        "resource_type": "solar|wind|hydro",
        "solar_radiation": 200,
        "wind_speed": 15,
        "elevation": 500
    }
    """
    try:
        data = request.get_json()
        
        suitability_score = geo_analyzer.assess_suitability(
            latitude=data.get('latitude'),
            longitude=data.get('longitude'),
            resource_type=data.get('resource_type'),
            solar_radiation=data.get('solar_radiation'),
            wind_speed=data.get('wind_speed'),
            elevation=data.get('elevation')
        )
        
        return jsonify({
            'suitability_score': float(suitability_score),
            'status': 'Highly Suitable' if suitability_score >= 75 else 
                     'Moderately Suitable' if suitability_score >= 50 else 
                     'Less Suitable'
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/transmission-corridors', methods=['POST'])
def identify_transmission_corridors():
    """
    Identify optimal transmission corridors
    
    Request JSON:
    {
        "sources": [{"latitude": 20.5, "longitude": 78.5, "location_name": "Site1", "capacity_mw": 100}],
        "demand_centers": [{"latitude": 21.5, "longitude": 79.5, "area_name": "City1"}]
    }
    """
    try:
        data = request.get_json()
        
        # Convert to GeoDataFrames
        import geopandas as gpd
        from shapely.geometry import Point
        
        sources = data.get('sources', [])
        demand_centers = data.get('demand_centers', [])
        
        if not sources or not demand_centers:
            return jsonify({'error': 'Sources and demand centers required'}), 400
        
        # Create GeoDataFrames
        source_geom = [Point(s['longitude'], s['latitude']) for s in sources]
        source_gdf = gpd.GeoDataFrame({
            'location_name': [s['location_name'] for s in sources],
            'latitude': [s['latitude'] for s in sources],
            'longitude': [s['longitude'] for s in sources],
            'capacity_mw': [s['capacity_mw'] for s in sources],
            'geometry': source_geom
        })
        
        demand_geom = [Point(d['longitude'], d['latitude']) for d in demand_centers]
        demand_gdf = gpd.GeoDataFrame({
            'area_name': [d['area_name'] for d in demand_centers],
            'latitude': [d['latitude'] for d in demand_centers],
            'longitude': [d['longitude'] for d in demand_centers],
            'geometry': demand_geom
        })
        
        corridors = geo_analyzer.identify_transmission_corridors(source_gdf, demand_gdf)
        
        return jsonify({
            'corridors': corridors.to_dict('records')
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/renewable-resources', methods=['GET'])
def get_renewable_resources():
    """Get all identified renewable resources"""
    try:
        resources = RenewableResource.query.all()
        return jsonify([r.to_dict() for r in resources]), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/renewable-resources', methods=['POST'])
def add_renewable_resource():
    """Add a new renewable resource location"""
    try:
        data = request.get_json()
        
        resource = RenewableResource(
            location_name=data.get('location_name'),
            latitude=data.get('latitude'),
            longitude=data.get('longitude'),
            resource_type=data.get('resource_type'),
            capacity_mw=data.get('capacity_mw'),
            annual_generation_mwh=data.get('annual_generation_mwh'),
            suitability_score=data.get('suitability_score'),
            land_area_sq_km=data.get('land_area_sq_km'),
            distance_to_grid_km=data.get('distance_to_grid_km'),
            environmental_impact=data.get('environmental_impact'),
            status=data.get('status', 'identified')
        )
        
        db.session.add(resource)
        db.session.commit()
        
        return jsonify(resource.to_dict()), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@bp.route('/capacity-analysis', methods=['POST'])
def analyze_capacity():
    """
    Analyze if renewable generation can meet demand
    
    Request JSON:
    {
        "predicted_demand_mwh": 5000,
        "renewable_capacity_mw": 1000,
        "days": 30
    }
    """
    try:
        data = request.get_json()
        
        predicted_demand = data.get('predicted_demand_mwh')
        renewable_capacity = data.get('renewable_capacity_mw')
        days = data.get('days', 30)
        
        # Assume 24-hour average demand: total_mwh / 24 = average_mw
        average_demand_mw = predicted_demand / 24
        
        # Solar: ~4-5 peak sun hours per day, Wind: capacity factor ~30-35%
        avg_solar_output = renewable_capacity * 0.5 * 0.18  # ~18% capacity factor
        avg_wind_output = renewable_capacity * 0.5 * 0.32   # ~32% capacity factor
        total_avg_output = avg_solar_output + avg_wind_output
        
        analysis = {
            'predicted_demand_mwh': float(predicted_demand),
            'predicted_demand_mw_average': float(average_demand_mw),
            'renewable_capacity_mw': float(renewable_capacity),
            'estimated_renewable_output_mw': float(total_avg_output),
            'supply_demand_ratio': float(total_avg_output / average_demand_mw) if average_demand_mw > 0 else 0,
            'deficit_surplus_mw': float(total_avg_output - average_demand_mw),
            'adequacy_status': 'Adequate' if total_avg_output >= average_demand_mw else 'Deficit',
            'additional_capacity_needed_mw': float(max(0, average_demand_mw - total_avg_output))
        }
        
        return jsonify(analysis), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500
