from flask import Flask
from flask_cors import CORS
import os
from dotenv import load_dotenv

load_dotenv()

def create_app():
    app = Flask(__name__)
    CORS(app)
    
    # Configuration
    app.config['JSON_SORT_KEYS'] = False
    
    # Register blueprints
    from app.routes import prediction_bp, geospatial_bp, distribution_bp, data_bp
    
    app.register_blueprint(prediction_bp, url_prefix='/api/predictions')
    app.register_blueprint(geospatial_bp, url_prefix='/api/geospatial')
    app.register_blueprint(distribution_bp, url_prefix='/api/distribution')
    app.register_blueprint(data_bp, url_prefix='/api/data')
    
    @app.route('/api/health', methods=['GET'])
    def health():
        return {'status': 'healthy'}, 200
    
    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5000)
