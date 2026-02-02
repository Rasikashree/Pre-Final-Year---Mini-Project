#!/bin/bash
# Power Planning System Startup Script

echo "Starting Power Planning System..."

# Start backend
echo "Starting Flask backend..."
cd backend
python -m pip install -r requirements.txt -q
python run.py &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Start frontend
echo "Starting React frontend..."
cd ../frontend
npm install -q
npm run dev &
FRONTEND_PID=$!

echo ""
echo "========================================="
echo "Power Planning System is starting"
echo "========================================="
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop all services"
echo "========================================="

# Wait for both processes
wait
