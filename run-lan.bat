@echo off
setlocal
set "APP_DIR=%~dp0app"
set "PORT=4174"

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
  call npm.cmd ci || ( echo Dependency install failed. & pause & exit /b 1 )
)

rem Fast start: only build the first time (or after rebuild.bat clears dist).
if exist "dist\index.html" goto serve
echo First run - building The Intelligence Stack ^(about a minute^)...
call npm.cmd run build || ( echo Build failed. & pause & exit /b 1 )

:serve
rem Free the port: kill any leftover server still holding it from a previous run.
powershell -NoProfile -Command "Get-NetTCPConnection -State Listen -LocalPort %PORT% -ErrorAction SilentlyContinue | Select-Object -Expand OwningProcess -Unique | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue }"

echo.
echo ============================================================
echo  VIEW ON YOUR PHONE - phone must be on the SAME Wi-Fi as this PC.
echo  Open one of these addresses in your phone's browser:
echo.
powershell -NoProfile -Command "Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' } | ForEach-Object { '     http://' + $_.IPAddress + ':%PORT%/' }"
echo.
echo  If Windows Firewall prompts the first time, click ALLOW (Private networks).
echo  After editing content, run rebuild.bat to refresh.
echo  Keep this window open while viewing. Press Ctrl+C to stop.
echo ============================================================
echo.

start "" "http://127.0.0.1:%PORT%/"
call npm.cmd run preview -- --host 0.0.0.0 --port %PORT% --strictPort
rem When the server stops (MOVE37 Stop button or Ctrl+C), close this window so it
rem releases the log file and leaves nothing behind to block the next launch.
exit
