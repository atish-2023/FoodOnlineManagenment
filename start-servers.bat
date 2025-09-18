@echo off
echo Starting FoodieWorld Servers...

REM Start backend server
echo Starting backend server on port 4000...
start /B node server_application/server.js

REM Wait a moment
timeout /t 3 /nobreak >nul

REM Start frontend server with network binding
echo Starting frontend server on port 4200...
start /B npx ng serve --host 0.0.0.0 --port 4200

echo.
echo Both servers are starting...
echo Frontend: http://192.168.1.137:4200
echo Backend:  http://192.168.1.137:4000
echo.
echo Press any key to exit...
pause >nul