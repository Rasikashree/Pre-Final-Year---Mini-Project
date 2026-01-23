from flask import Flask
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
import os

db = SQLAlchemy()

def create_app():
    """Application factory function"""
    app = Flask(__name__)
    
    # Configuration
    app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'sqlite:///power_planning.db')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['JSON_SORT_KEYS'] = False
    
    # Initialize extensions
    db.init_app(app)
    CORS(app)
    
    # Register blueprints (robust to optional deps)
    try:
        from app.routes import prediction_bp
        app.register_blueprint(prediction_bp.bp)
    except Exception as e:
        print(f"Skipping prediction blueprint due to import error: {e}")
    try:
        from app.routes import geospatial_bp
        app.register_blueprint(geospatial_bp.bp)
    except Exception as e:
        print(f"Skipping geospatial blueprint due to import error: {e}")
    from app.routes import distribution_bp
    app.register_blueprint(distribution_bp.bp)
    
    # Create tables
    with app.app_context():
        db.create_all()
    
    return app
