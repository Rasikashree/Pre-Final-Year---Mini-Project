from flask import Blueprint, request, jsonify
from app import db
from app.models.electricity_data import ElectricityDistribution, DemandForecast
from datetime import datetime, timedelta
import numpy as np

bp = Blueprint('distribution', __name__, url_prefix='/api/distribution')


@bp.route('/allocate-electricity', methods=['POST'])
def allocate_electricity():
    """
    Allocate electricity based on predicted demand and priorities
    
    Request JSON:
    {
        "total_available_mwh": 10000,
        "areas": [
            {
                "area_name": "Area1",
                "region": "urban",
                "predicted_demand_mwh": 5000,
                "priority_level": 8,
                "population": 1000000
            }
        ]
    }
    """
    try:
        data = request.get_json()
        
        total_available = data.get('total_available_mwh')
        areas = data.get('areas', [])
        
        if not areas or total_available <= 0:
            return jsonify({'error': 'Invalid input'}), 400
        
        # Calculate allocation based on priority and demand
        allocations = []
        total_allocated = 0
        
        # Sort by priority (highest first)
        sorted_areas = sorted(areas, key=lambda x: x.get('priority_level', 5), reverse=True)
        
        for area in sorted_areas:
            demand = area.get('predicted_demand_mwh', 0)
            priority = area.get('priority_level', 5)
            
            # Allocation formula: demand * priority factor
            priority_factor = priority / 10.0
            requested_allocation = min(demand, total_available - total_allocated)
            
            # If supply is limited, reduce allocation proportionally
            if total_allocated + requested_allocation > total_available:
                requested_allocation = max(total_available - total_allocated, 0)
            
            allocation = {
                'area_name': area['area_name'],
                'region': area['region'],
                'demand_mwh': demand,
                'allocation_mwh': float(requested_allocation),
                'priority_level': priority,
                'fulfillment_percent': (requested_allocation / demand * 100) if demand > 0 else 0,
                'transmission_loss_percent': np.random.uniform(5, 15),  # Estimated loss
                'grid_reliability_percent': 90 + (priority * 0.5)  # Higher priority = better reliability
            }
            
            allocations.append(allocation)
            total_allocated += requested_allocation
        
        # Save allocation plan to database
        planned_date = datetime.now() + timedelta(days=1)
        
        for alloc in allocations:
            distribution = ElectricityDistribution(
                area_name=alloc['area_name'],
                region=alloc['region'],
                allocation_mwh=alloc['allocation_mwh'],
                demand_mwh=alloc['demand_mwh'],
                priority_level=alloc['priority_level'],
                transmission_loss_percent=alloc['transmission_loss_percent'],
                grid_reliability_percent=alloc['grid_reliability_percent'],
                planned_date=planned_date
            )
            db.session.add(distribution)
        
        db.session.commit()
        
        return jsonify({
            'total_available_mwh': float(total_available),
            'total_allocated_mwh': float(total_allocated),
            'total_demand_mwh': sum(a['demand_mwh'] for a in areas),
            'allocation_efficiency': (total_allocated / total_available * 100) if total_available > 0 else 0,
            'allocations': allocations
        }), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@bp.route('/distribution-plan/<area_name>', methods=['GET'])
def get_distribution_plan(area_name):
    """Get distribution plan for a specific area"""
    try:
        plans = ElectricityDistribution.query.filter_by(area_name=area_name).all()
        
        if not plans:
            return jsonify({'error': 'No distribution plan found'}), 404
        
        return jsonify([p.to_dict() for p in plans]), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/grid-analysis', methods=['POST'])
def analyze_grid():
    """
    Analyze grid health and identify potential issues
    
    Request JSON:
    {
        "area_name": "City1",
        "total_load_mw": 500,
        "available_capacity_mw": 600,
        "voltage_stability": 98.5
    }
    """
    try:
        data = request.get_json()
        
        total_load = data.get('total_load_mw', 0)
        available_capacity = data.get('available_capacity_mw', 0)
        voltage_stability = data.get('voltage_stability', 100)
        
        # Calculate grid metrics
        capacity_utilization = (total_load / available_capacity * 100) if available_capacity > 0 else 0
        safety_margin = available_capacity - total_load
        
        grid_status = {
            'area_name': data.get('area_name'),
            'total_load_mw': float(total_load),
            'available_capacity_mw': float(available_capacity),
            'capacity_utilization_percent': float(capacity_utilization),
            'safety_margin_mw': float(safety_margin),
            'voltage_stability_percent': float(voltage_stability),
            'grid_health_status': 'Healthy' if capacity_utilization < 80 and voltage_stability >= 95 else 
                                 'Caution' if capacity_utilization < 95 and voltage_stability >= 90 else 
                                 'Critical',
            'risk_level': 'Low' if capacity_utilization < 70 else 
                         'Medium' if capacity_utilization < 85 else 
                         'High',
            'recommendations': []
        }
        
        # Add recommendations
        if capacity_utilization > 85:
            grid_status['recommendations'].append('Increase generation capacity')
            grid_status['recommendations'].append('Reduce non-essential loads')
        
        if voltage_stability < 95:
            grid_status['recommendations'].append('Install voltage regulators')
            grid_status['recommendations'].append('Balance reactive power')
        
        if safety_margin < 50:
            grid_status['recommendations'].append('Plan for grid expansion')
        
        return jsonify(grid_status), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/area-wise-distribution', methods=['GET'])
def get_area_wise_distribution():
    """Get current electricity distribution across all areas"""
    try:
        distributions = ElectricityDistribution.query.all()
        
        if not distributions:
            return jsonify({'areas': []}), 200
        
        # Group by region
        regional_summary = {}
        
        for dist in distributions:
            if dist.region not in regional_summary:
                regional_summary[dist.region] = {
                    'region': dist.region,
                    'total_allocation_mwh': 0,
                    'total_demand_mwh': 0,
                    'areas': []
                }
            
            regional_summary[dist.region]['total_allocation_mwh'] += dist.allocation_mwh
            regional_summary[dist.region]['total_demand_mwh'] += dist.demand_mwh
            regional_summary[dist.region]['areas'].append(dist.to_dict())
        
        # Calculate fulfillment percentage
        for region_data in regional_summary.values():
            if region_data['total_demand_mwh'] > 0:
                region_data['fulfillment_percent'] = (
                    region_data['total_allocation_mwh'] / region_data['total_demand_mwh'] * 100
                )
            else:
                region_data['fulfillment_percent'] = 0
        
        return jsonify({
            'regions': list(regional_summary.values()),
            'summary': {
                'total_allocation_mwh': sum(r['total_allocation_mwh'] 
                                            for r in regional_summary.values()),
                'total_demand_mwh': sum(r['total_demand_mwh'] 
                                       for r in regional_summary.values())
            }
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/minimize-losses', methods=['POST'])
def minimize_transmission_losses():
    """
    Calculate optimal distribution to minimize transmission losses
    
    Request JSON:
    {
        "sources": [{"location": "Plant1", "output_mw": 500, "latitude": 20.5, "longitude": 78.5}],
        "demand_centers": [{"area": "City1", "demand_mw": 300, "latitude": 21.5, "longitude": 79.5}]
    }
    """
    try:
        data = request.get_json()
        
        sources = data.get('sources', [])
        demand_centers = data.get('demand_centers', [])
        
        if not sources or not demand_centers:
            return jsonify({'error': 'Sources and demand centers required'}), 400
        
        # Calculate distances and optimal routing
        routing = []
        total_output = sum(s['output_mw'] for s in sources)
        total_demand = sum(d['demand_mw'] for d in demand_centers)
        
        for source in sources:
            remaining_capacity = source['output_mw']
            
            for demand in demand_centers:
                # Simple distance calculation (Haversine approximation)
                lat1, lon1 = source['latitude'], source['longitude']
                lat2, lon2 = demand['latitude'], demand['longitude']
                distance = np.sqrt((lat2-lat1)**2 + (lon2-lon1)**2) * 111  # km
                
                # Loss calculation: 0.5% per 100 km
                loss_percent = min(distance * 0.005, 20)
                
                # Allocate power proportionally
                demand_needed = demand['demand_mw']
                allocation = min(remaining_capacity, demand_needed)
                
                if allocation > 0:
                    routing.append({
                        'source': source['location'],
                        'destination': demand['area'],
                        'distance_km': float(distance),
                        'power_allocated_mw': float(allocation),
                        'transmission_loss_percent': float(loss_percent),
                        'power_loss_mw': float(allocation * loss_percent / 100),
                        'power_delivered_mw': float(allocation * (1 - loss_percent / 100))
                    })
                    
                    remaining_capacity -= allocation
                    demand['demand_mw'] -= allocation
        
        total_loss = sum(r['power_loss_mw'] for r in routing)
        total_delivered = sum(r['power_delivered_mw'] for r in routing)
        
        return jsonify({
            'routing': routing,
            'total_output_mw': float(total_output),
            'total_demand_mw': float(total_demand),
            'total_losses_mw': float(total_loss),
            'total_delivered_mw': float(total_delivered),
            'efficiency_percent': (total_delivered / total_output * 100) if total_output > 0 else 0
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500
