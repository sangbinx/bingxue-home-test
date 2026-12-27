@echo off
cd /d "%~dp0"
start "Bingxue Prototype Server" cmd /k python -m http.server 8770 --bind 0.0.0.0
ping -n 3 127.0.0.1 >nul
start "" http://127.0.0.1:8770/
