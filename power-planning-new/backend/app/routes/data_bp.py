from flask import Blueprint, request, jsonify
import os

data_bp = Blueprint('data', __name__)

# Store uploaded data info
uploaded_data = []

@data_bp.route('', methods=['GET'])
def get_data():
    """Get all data"""
    data = [
        {'id': 1, 'name': 'Sample Data 1', 'date': '2024-01-15'},
        {'id': 2, 'name': 'Sample Data 2', 'date': '2024-01-16'},
    ]
    return jsonify(data), 200

@data_bp.route('/upload', methods=['POST'])
def upload_data():
    """Upload data file"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        # Process file
        filename = file.filename
        uploaded_data.append({'name': filename, 'date': 'now'})
        
        return jsonify({
            'message': 'File uploaded successfully',
            'filename': filename
        }), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@data_bp.route('/<int:data_id>', methods=['GET'])
def get_data_by_id(data_id):
    """Get specific data"""
    return jsonify({'id': data_id, 'name': 'Data Item'}), 200
