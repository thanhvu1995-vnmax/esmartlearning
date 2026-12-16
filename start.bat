@echo off
title ESmart-Learning Classroom Web App (MySQL + 60-min)
echo ============================================================
echo   ESmart-Learning - Starter 1 Classroom & Self-Practice App
echo ============================================================
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [LOI] Chua cai dat Node.js! Vui long tai Node.js LTS tai https://nodejs.org
    pause
    exit /b 1
)
echo Dang khoi dong may chu tai http://localhost:3000 ...
echo Giang vien mac dinh: teacher / esmart2026  ^|  Ma phong: ESMART-S1
start "" http://localhost:3000
node "%~dp0server.js"
pause
