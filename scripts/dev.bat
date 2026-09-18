@echo off
cd /d "%~dp0.."
start "MOST 1/3 server" cmd /k "cd /d %cd%\server && npm run dev"
timeout /t 2 /nobreak >nul
start "MOST 2/3 agent" cmd /k "cd /d %cd%\apps\agent && set NODE_TLS_REJECT_UNAUTHORIZED=0 && npm start"
start "MOST 3/3 operator" cmd /k "cd /d %cd% && npm run dev"