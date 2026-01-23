# 🚀 Deployment Guide

## Production Deployment

### Backend Deployment (Python Flask)

#### Option 1: Heroku Deployment

1. **Create Heroku Account** and install Heroku CLI

2. **Create Procfile**
```
web: gunicorn -w 4 -b 0.0.0.0:$PORT run:app
```

3. **Create runtime.txt**
```
python-3.10.13
```

4. **Deploy**
```bash
heroku login
heroku create power-planning-api
git push heroku main
```

#### Option 2: AWS EC2 Deployment

1. **Launch EC2 Instance**
   - AMI: Ubuntu 22.04
   - Instance: t3.medium
   - Security: Allow ports 80, 443, 5000

2. **Connect and Setup**
```bash
ssh -i key.pem ubuntu@instance-ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Python
sudo apt install python3-pip python3-venv -y

# Clone project
git clone <repo-url>
cd power-planning-system/backend

# Setup
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Create systemd service
sudo nano /etc/systemd/system/power-planning.service
```

3. **Service File**
```ini
[Unit]
Description=Power Planning System API
After=network.target

[Service]
User=ubuntu
WorkingDirectory=/home/ubuntu/power-planning-system/backend
Environment="PATH=/home/ubuntu/power-planning-system/backend/venv/bin"
ExecStart=/home/ubuntu/power-planning-system/backend/venv/bin/gunicorn -w 4 -b 0.0.0.0:5000 run:app

[Install]
WantedBy=multi-user.target
```

4. **Start Service**
```bash
sudo systemctl start power-planning
sudo systemctl enable power-planning
```

#### Option 3: Docker Deployment

1. **Create Dockerfile**
```dockerfile
FROM python:3.10-slim

WORKDIR /app

COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY backend/ .

EXPOSE 5000

CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "run:app"]
```

2. **Create docker-compose.yml**
```yaml
version: '3.8'

services:
  backend:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "5000:5000"
    environment:
      - FLASK_ENV=production
      - DATABASE_URL=sqlite:///power_planning.db
    volumes:
      - ./backend:/app

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    depends_on:
      - backend
```

3. **Build and Run**
```bash
docker-compose up -d
```

### Frontend Deployment (React)

#### Option 1: Vercel Deployment

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Connect to Vercel**
   - Go to vercel.com
   - Import GitHub repository
   - Configure build settings
   - Deploy

#### Option 2: Netlify Deployment

1. **Build the Project**
```bash
cd frontend
npm run build
```

2. **Deploy to Netlify**
   - Drag and drop the `dist` folder to Netlify
   - Or connect GitHub for continuous deployment

#### Option 3: AWS S3 + CloudFront

1. **Build**
```bash
npm run build
```

2. **Upload to S3**
```bash
aws s3 sync dist/ s3://your-bucket-name/ --delete
```

3. **Create CloudFront Distribution**
   - Origin: S3 bucket
   - Caching: Optimize for performance
   - HTTPS: Enable

### Environment Configuration

#### Backend (.env - Production)
```
FLASK_ENV=production
FLASK_APP=run.py
DATABASE_URL=postgresql://user:password@host:5432/power_planning
SECRET_KEY=<strong-random-key>
CORS_ORIGINS=https://yourdomain.com
```

#### Frontend (vite.config.js)
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://api.yourdomain.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/api'),
      },
    },
  },
})
```

---

## 📊 Production Database Migration

### From SQLite to PostgreSQL

1. **Install PostgreSQL**
```bash
# Ubuntu
sudo apt install postgresql postgresql-contrib

# Mac
brew install postgresql
```

2. **Create Database**
```bash
createdb power_planning
```

3. **Update Connection String**
```bash
# .env
DATABASE_URL=postgresql://user:password@localhost:5432/power_planning
```

4. **Run Migrations**
```bash
python
from app import db, create_app
app = create_app()
with app.app_context():
    db.create_all()
```

---

## 🔒 Security Best Practices

### Backend Security

1. **Environment Variables**
```python
# Never commit .env
import os
SECRET_KEY = os.getenv('SECRET_KEY')
DATABASE_URL = os.getenv('DATABASE_URL')
```

2. **Enable HTTPS**
```python
# run.py
if __name__ == '__main__':
    app.run(ssl_context='adhoc')  # or use certifi
```

3. **Rate Limiting**
```python
from flask_limiter import Limiter

limiter = Limiter(app)

@bp.route('/forecast', methods=['POST'])
@limiter.limit("10 per minute")
def forecast_demand():
    pass
```

4. **API Key Authentication**
```python
from functools import wraps

def require_api_key(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        api_key = request.headers.get('X-API-Key')
        if not api_key or api_key != os.getenv('API_KEY'):
            return {'error': 'Invalid API key'}, 401
        return f(*args, **kwargs)
    return decorated
```

### Frontend Security

1. **Use HTTPS Only**
```javascript
// Force HTTPS in production
if (window.location.protocol !== 'https:') {
  window.location.protocol = 'https:'
}
```

2. **Content Security Policy**
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline'; 
               style-src 'self' 'unsafe-inline'">
```

3. **Secure Cookies**
```javascript
document.cookie = "token=value; Secure; SameSite=Strict; HttpOnly"
```

---

## 📈 Performance Optimization

### Backend Optimization

1. **Enable Caching**
```python
from flask_caching import Cache

cache = Cache(app, config={'CACHE_TYPE': 'simple'})

@bp.route('/historical/<region>/<area>')
@cache.cached(timeout=3600)  # 1 hour cache
def get_historical(region, area):
    pass
```

2. **Database Indexing**
```python
class ElectricityData(db.Model):
    __table_args__ = (
        Index('idx_region_area_date', 'region', 'area_name', 'date'),
        Index('idx_resource_type', 'resource_type'),
    )
```

3. **Query Optimization**
```python
# Use eager loading
results = ElectricityData.query.options(
    joinedload('forecasts')
).all()
```

### Frontend Optimization

1. **Code Splitting**
```javascript
import { lazy, Suspense } from 'react'

const DemandPrediction = lazy(() => import('./pages/DemandPrediction'))

export default function App() {
  return (
    <Suspense fallback={<Loader />}>
      <DemandPrediction />
    </Suspense>
  )
}
```

2. **Image Optimization**
```javascript
import { Image } from './components/OptimizedImage'

<Image src="map.png" alt="Map" width={800} height={600} />
```

3. **Memoization**
```javascript
import { memo } from 'react'

const Chart = memo(({ data }) => {
  return <LineChart data={data} />
})
```

---

## 📊 Monitoring & Logging

### Backend Monitoring

1. **Application Logging**
```python
import logging

logging.basicConfig(
    filename='app.log',
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

logger = logging.getLogger(__name__)
logger.info('Prediction generated for Mumbai')
```

2. **Error Tracking (Sentry)**
```python
import sentry_sdk

sentry_sdk.init(
    dsn="https://examplePublicKey@o0.ingest.sentry.io/0",
    traces_sample_rate=1.0
)
```

3. **Performance Monitoring**
```python
from flask_debugtoolbar import DebugToolbarExtension

app.config['DEBUG_TB_INTERCEPT_REDIRECTS'] = False
toolbar = DebugToolbarExtension(app)
```

### Frontend Monitoring

1. **Error Boundary**
```javascript
class ErrorBoundary extends React.Component {
  componentDidCatch(error, errorInfo) {
    console.error(error, errorInfo)
    // Send to error tracking service
  }
  
  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong</h1>
    }
    return this.props.children
  }
}
```

2. **Performance Metrics**
```javascript
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals'

getCLS(console.log)
getFID(console.log)
```

---

## 🔄 Continuous Integration/Deployment

### GitHub Actions Workflow

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Set up Python
        uses: actions/setup-python@v2
        with:
          python-version: 3.10
      
      - name: Install dependencies
        run: |
          cd backend
          pip install -r requirements.txt
      
      - name: Run tests
        run: |
          cd backend
          pytest

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to production
        run: |
          # Add deployment commands
          git push heroku main
```

---

## 📋 Maintenance Checklist

### Weekly
- [ ] Check error logs
- [ ] Monitor API response times
- [ ] Verify database backups
- [ ] Review user feedback

### Monthly
- [ ] Update dependencies
- [ ] Review security patches
- [ ] Analyze performance metrics
- [ ] Test disaster recovery

### Quarterly
- [ ] Full security audit
- [ ] Load testing
- [ ] Feature review
- [ ] User satisfaction survey

---

## 🆘 Troubleshooting Production Issues

### High Memory Usage
```bash
# Check memory
free -h

# Kill high memory processes
kill -9 <PID>

# Restart service
sudo systemctl restart power-planning
```

### Database Connection Issues
```bash
# Test connection
psql -U user -d power_planning -h localhost

# Check connections
SELECT * FROM pg_stat_activity;

# Increase pool size in .env
DATABASE_POOL_SIZE=20
```

### API Rate Limiting
```python
# Adjust rate limits
@limiter.limit("100 per hour")
def forecast():
    pass
```

---

## 📞 Support Resources

- **Deployment Help:** https://docs.heroku.com
- **AWS EC2:** https://aws.amazon.com/ec2/
- **Docker:** https://docker.com
- **GitHub Actions:** https://github.com/features/actions

---

**Version:** 1.0.0  
**Last Updated:** January 2026
