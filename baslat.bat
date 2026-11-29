@echo off
chcp 65001 >nul
cd /d "%~dp0"

rem API'yi ayrı pencerede başlat (http://localhost:3001)
start "Adaptime API" cmd /k "npm run dev:server"

rem Arayüzü bu pencerede başlat ve tarayıcıyı aç (http://localhost:5173)
npm run dev -- --open
