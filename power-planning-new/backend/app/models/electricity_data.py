import random
import math
from datetime import datetime, timedelta

class ElectricityData:
    def __init__(self):
        self.data = []
    
    def add_record(self, timestamp, demand, temperature, humidity):
        """Add a new electricity data record"""
        record = {
            'timestamp': timestamp,
            'demand': demand,
            'temperature': temperature,
            'humidity': humidity
        }
        self.data.append(record)
        return record
    
    def get_all(self):
        """Get all records"""
        return self.data
    
    def to_dict(self):
        """Convert to dictionary"""
        return {'data': self.data} if self.data else {'data': []}
    
    def generate_sample_data(self, days=30):
        """Generate sample electricity data"""
        self.data = []
        now = datetime.now()
        
        for i in range(days * 24):
            timestamp = now - timedelta(hours=i)
            demand = 50 + 30 * math.sin(i / 24) + random.gauss(0, 5)
            temperature = 20 + 10 * math.sin(i / 24) + random.gauss(0, 2)
            humidity = 60 + 20 * math.sin(i / 12) + random.gauss(0, 5)
            
            self.add_record(
                timestamp.isoformat(),
                max(0, demand),
                temperature,
                humidity
            )
        
        return self.data
