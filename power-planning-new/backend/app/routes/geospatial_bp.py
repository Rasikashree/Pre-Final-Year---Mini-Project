from flask import Blueprint, request, jsonify
from app.utils.geospatial import GeospatialAnalyzer
from app.utils.ml_models import RenewableEnergyPlanner

geospatial_bp = Blueprint('geospatial', __name__)

# Initialize analyzer and planner
analyzer = GeospatialAnalyzer()
planner = RenewableEnergyPlanner()

@geospatial_bp.route('', methods=['GET'])
def get_geospatial_data():
    """Get geospatial analysis data"""
    data = analyzer.get_all_locations()
    return jsonify(data), 200

@geospatial_bp.route('', methods=['POST'])
def analyze_geospatial():
    """Perform geospatial analysis"""
    try:
        data = request.get_json()
        result = analyzer.analyze(data)
        return jsonify(result), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@geospatial_bp.route('/locations', methods=['GET'])
def get_locations():
    """Get all location points"""
    locations = analyzer.get_all_locations()
    return jsonify(locations), 200

@geospatial_bp.route('/renewable-sites', methods=['GET'])
def get_renewable_sites():
    """Get suitable locations for renewable energy"""
    try:
        infrastructure_type = request.args.get('type', 'solar')  # solar, wind, or grid
        min_suitability = float(request.args.get('min_suitability', 0.75))
        
        locations = planner.identify_suitable_locations(infrastructure_type, min_suitability)
        return jsonify(locations), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@geospatial_bp.route('/renewable-capacity', methods=['POST'])
def calculate_renewable_capacity():
    """Calculate renewable energy capacity"""
    try:
        data = request.get_json()
        locations = data.get('locations', [])
        capacity = planner.calculate_renewable_capacity(locations)
        return jsonify(capacity), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
