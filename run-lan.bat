@echo off
setlocal
set "APP_DIR=%~dp0app"
set "PORT=4173"

cd /d "%APP_DIR%" || (
  echo Could not find app folder: "%APP_DIR%"
  pause
  exit /b 1
)

where node >nul 2>nul || (
  echo Node.js 20 or newer is required.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installing dependencies...
  npm.cmd ci || ( echo Dependency install failed. & pause & exit /b 1 )
)

echo Building The Intelligence Stack...
npm.cmd run build || ( echo Build failed. & pause & exit /b 1 )

echo.
echo ============================================================
echo  VIEW ON YOUR PHONE - phone must be on the SAME Wi-Fi as this PC.
echo  Open one of these addresses in your phone's browser:
echo.
powershell -NoProfile -Command "Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' } | ForEach-Object { '     http://' + $_.IPAddress + ':%PORT%/' }"
echo.
echo  If Windows Firewall prompts the first time, click ALLOW (Private networks).
echo  Keep this window open while viewing. Press Ctrl+C to stop.
echo ============================================================
echo.

start "" "http://127.0.0.1:%PORT%/"
npm.cmd run preview -- --host 0.0.0.0 --port %PORT% --strictPort
pause
