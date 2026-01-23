from flask import Blueprint, request, jsonify
from app import db
from app.models.electricity_data import ElectricityData, DemandForecast
from app.utils.ml_models import DemandPredictor
import pandas as pd
import numpy as np
from datetime import datetime, timedelta

bp = Blueprint('prediction', __name__, url_prefix='/api/prediction')

predictor = DemandPredictor()


@bp.route('/forecast', methods=['POST'])
def forecast_demand():
    """
    Generate electricity demand forecast
    
    Request JSON:
    {
        "region": "urban|rural|semi-urban|industrial",
        "area_name": "string",
        "days_ahead": 30,
        "model": "lstm|xgboost|arima|ensemble"
    }
    """
    try:
        data = request.get_json()
        region = data.get('region')
        area_name = data.get('area_name')
        days_ahead = data.get('days_ahead', 30)
        model_type = data.get('model', 'ensemble')
        
        # Get historical data
        historical_data = ElectricityData.query.filter_by(
            region=region, 
            area_name=area_name
        ).order_by(ElectricityData.date).all()
        
        if not historical_data:
            return jsonify({'error': 'No historical data found'}), 404
        
        # Convert to DataFrame
        df_data = pd.DataFrame([
            {
                'date': h.date,
                'consumption_mwh': h.consumption_mwh,
                'temperature': h.temperature,
                'humidity': h.humidity,
                'wind_speed': h.wind_speed
            }
            for h in historical_data
        ])
        
        df_data.set_index('date', inplace=True)
        df_data = df_data.asfreq('D', fill_value=df_data['consumption_mwh'].mean())
        
        # Generate forecasts
        forecasts = {}
        
        if model_type in ['lstm', 'ensemble']:
            try:
                predictor.train_lstm(df_data, epochs=20)
                lstm_pred = predictor.predict_lstm(df_data, days_ahead)
                forecasts['lstm'] = lstm_pred
            except:
                forecasts['lstm'] = None
        
        if model_type in ['arima', 'ensemble']:
            try:
                arima_pred = predictor.predict_arima(df_data, steps=days_ahead)
                forecasts['arima'] = arima_pred
            except:
                forecasts['arima'] = None
        
        # Use ensemble or single model
        if model_type == 'ensemble' and forecasts['lstm'] is not None:
            # Simple average of available models
            valid_preds = [p for p in forecasts.values() if p is not None]
            if valid_preds:
                final_prediction = np.mean(valid_preds, axis=0)
            else:
                final_prediction = forecasts['lstm'] or forecasts['arima']
        else:
            final_prediction = forecasts.get(model_type) or forecasts.get('lstm') or forecasts.get('arima')
        
        # Calculate confidence intervals (95%)
        recent_std = df_data['consumption_mwh'].tail(30).std()
        ci_lower = final_prediction - 1.96 * recent_std
        ci_upper = final_prediction + 1.96 * recent_std
        
        # Save forecasts to database
        base_date = datetime.now()
        forecast_objects = []
        
        for i, pred in enumerate(final_prediction):
            forecast_date = base_date + timedelta(days=i+1)
            forecast_obj = DemandForecast(
                region=region,
                area_name=area_name,
                forecast_date=forecast_date,
                predicted_demand_mwh=float(pred),
                confidence_interval_lower=float(ci_lower[i]),
                confidence_interval_upper=float(ci_upper[i]),
                model_used=model_type,
                forecast_horizon='short-term' if days_ahead <= 30 else 'long-term'
            )
            forecast_objects.append(forecast_obj)
        
        db.session.add_all(forecast_objects)
        db.session.commit()
        
        # Prepare response
        response_data = {
            'region': region,
            'area_name': area_name,
            'model_used': model_type,
            'forecast_horizon': 'short-term' if days_ahead <= 30 else 'long-term',
            'forecasts': [
                {
                    'date': (base_date + timedelta(days=i+1)).isoformat(),
                    'predicted_demand_mwh': float(pred),
                    'confidence_interval': {
                        'lower': float(ci_lower[i]),
                        'upper': float(ci_upper[i])
                    }
                }
                for i, pred in enumerate(final_prediction)
            ]
        }
        
        return jsonify(response_data), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/historical/<region>/<area_name>', methods=['GET'])
def get_historical_data(region, area_name):
    """Get historical electricity consumption data"""
    try:
        historical_data = ElectricityData.query.filter_by(
            region=region,
            area_name=area_name
        ).order_by(ElectricityData.date).all()
        
        if not historical_data:
            return jsonify({'error': 'No data found'}), 404
        
        return jsonify([h.to_dict() for h in historical_data]), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@bp.route('/upload-historical', methods=['POST'])
def upload_historical_data():
    """Upload historical electricity data"""
    try:
        data = request.get_json()
        
        for record in data:
            electricity_data = ElectricityData(
                region=record.get('region'),
                area_name=record.get('area_name'),
                consumption_mwh=record.get('consumption_mwh'),
                date=datetime.fromisoformat(record.get('date')),
                temperature=record.get('temperature'),
                humidity=record.get('humidity'),
                wind_speed=record.get('wind_speed'),
                solar_radiation=record.get('solar_radiation'),
                population=record.get('population'),
                industrial_output=record.get('industrial_output')
            )
            db.session.add(electricity_data)
        
        db.session.commit()
        return jsonify({'message': 'Data uploaded successfully'}), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@bp.route('/impact-analysis/<region>', methods=['GET'])
def analyze_urban_rural_impact(region):
    """
    Analyze impact of heavy urban/industrial usage on rural areas
    """
    try:
        # Get demand data for different area types
        urban_data = ElectricityData.query.filter_by(region='urban').all()
        industrial_data = ElectricityData.query.filter_by(region='industrial').all()
        rural_data = ElectricityData.query.filter_by(region='rural').all()
        
        urban_avg = np.mean([d.consumption_mwh for d in urban_data]) if urban_data else 0
        industrial_avg = np.mean([d.consumption_mwh for d in industrial_data]) if industrial_data else 0
        rural_avg = np.mean([d.consumption_mwh for d in rural_data]) if rural_data else 0
        
        total_demand = urban_avg + industrial_avg + rural_avg
        
        analysis = {
            'urban_percentage': (urban_avg / total_demand * 100) if total_demand > 0 else 0,
            'industrial_percentage': (industrial_avg / total_demand * 100) if total_demand > 0 else 0,
            'rural_percentage': (rural_avg / total_demand * 100) if total_demand > 0 else 0,
            'urban_avg_consumption_mwh': float(urban_avg),
            'industrial_avg_consumption_mwh': float(industrial_avg),
            'rural_avg_consumption_mwh': float(rural_avg),
            'imbalance_ratio': (urban_avg + industrial_avg) / rural_avg if rural_avg > 0 else 0,
            'recommendation': 'Increase allocation to rural areas' if (urban_avg + industrial_avg) > rural_avg * 2 else 'Balanced distribution'
        }
        
        return jsonify(analysis), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500
