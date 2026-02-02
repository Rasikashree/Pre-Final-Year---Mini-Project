from flask import Blueprint, request, jsonify
from app.utils.ml_models import DistributionOptimizer

distribution_bp = Blueprint('distribution', __name__)

# Initialize optimizer
optimizer = DistributionOptimizer()

@distribution_bp.route('', methods=['GET'])
def get_distribution():
    """Get distribution network data"""
    data = [
        {'name': 'Rural', 'value': 800, 'type': 'demand'},
        {'name': 'Urban', 'value': 5000, 'type': 'demand'},
        {'name': 'Semi-Urban', 'value': 1500, 'type': 'demand'},
        {'name': 'Industrial', 'value': 3000, 'type': 'demand'},
    ]
    return jsonify(data), 200

@distribution_bp.route('', methods=['PUT'])
def update_distribution():
    """Update distribution settings"""
    try:
        data = request.get_json()
        return jsonify({'message': 'Distribution updated', 'data': data}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@distribution_bp.route('/optimize', methods=['POST'])
def optimize_distribution():
    """Optimize distribution network"""
    try:
        data = request.get_json()
        demand_data = data.get('demand', {
            'urban_demand': 5000,
            'semi_urban_demand': 1500,
            'rural_demand': 800,
            'industrial_demand': 3000
        })
        generation_capacity = data.get('capacity', 10000)
        
        allocation = optimizer.optimize_distribution(demand_data, generation_capacity)
        return jsonify(allocation), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@distribution_bp.route('/allocation-summary', methods=['GET'])
def get_allocation_summary():
    """Get current electricity allocation summary"""
    try:
        # Sample allocation
        allocation = optimizer.optimize_distribution(
            {'urban_demand': 5000, 'semi_urban_demand': 1500, 'rural_demand': 800, 'industrial_demand': 3000},
            10000
        )
        return jsonify(allocation), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
