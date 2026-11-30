@echo off
title Soluciones Integrales - Servidor Wi-Fi
cd /d "%~dp0"
echo.
echo   Soluciones Integrales - servidor para pasar tarjetas al celular
echo   Dejá esta ventana abierta mientras pasás las imagenes.
echo.
node servidor-transferir.js
echo.
echo El servidor se detuvo. Presioná una tecla para cerrar.
pause
