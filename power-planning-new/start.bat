@echo off
REM Power Planning System Startup Script for Windows

echo Starting Power Planning System...
echo.

REM Start backend in new terminal
echo Starting Flask backend on port 5000...
start cmd /k "cd backend && python -m pip install -r requirements.txt && python run.py"

REM Wait a moment for backend to start
timeout /t 3 /nobreak

REM Start frontend in new terminal
echo Starting React frontend on port 3000...
start cmd /k "cd frontend && npm install && npm run dev"

echo.
echo =========================================
echo Power Planning System is starting
echo =========================================
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000
echo.
echo Close terminal windows to stop services
echo =========================================
pause
