from flask import Blueprint, request, jsonify
from app.utils.ml_models import DemandPredictor, DemandForecastingModel

prediction_bp = Blueprint('predictions', __name__)

# Initialize predictors
predictor = DemandPredictor()
forecaster = DemandForecastingModel()

@prediction_bp.route('', methods=['GET'])
def get_predictions():
    """Get existing predictions"""
    predictions = predictor.get_latest_predictions()
    return jsonify(predictions), 200

@prediction_bp.route('', methods=['POST'])
def create_prediction():
    """Create new predictions"""
    try:
        data = request.get_json()
        timeframe = data.get('timeframe', '24h')
        
        predictions = predictor.predict(timeframe)
        return jsonify(predictions), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@prediction_bp.route('/<int:pred_id>', methods=['GET'])
def get_prediction(pred_id):
    """Get specific prediction"""
    prediction = predictor.get_prediction(pred_id)
    if prediction:
        return jsonify(prediction), 200
    return jsonify({'error': 'Prediction not found'}), 404

@prediction_bp.route('/regional', methods=['GET'])
def get_regional_predictions():
    """Get regional demand predictions"""
    try:
        months = int(request.args.get('months', 12))
        predictions = forecaster.predict_regional_demand(months)
        return jsonify(predictions), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@prediction_bp.route('/state/<state>/<area_type>', methods=['GET'])
def get_state_prediction(state, area_type):
    """Get prediction for specific state and area type"""
    try:
        months = int(request.args.get('months', 12))
        predictions = forecaster.predict_future_demand(state, area_type, months)
        return jsonify(predictions), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@prediction_bp.route('/impact-analysis', methods=['GET'])
def get_impact_analysis():
    """Get urban-rural impact analysis"""
    try:
        analysis = forecaster.analyze_urban_rural_impact()
        return jsonify(analysis), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
