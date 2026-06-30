@echo off
setlocal
set "APP_DIR=%~dp0app"
set "PORT=4174"
set "URL=http://127.0.0.1:%PORT%/"

cd /d "%APP_DIR%" || (
  echo Could not find app folder: "%APP_DIR%"
  pause
  exit /b 1
)

where node >nul 2>nul || (
  echo Node.js 20 or newer is required to run The Intelligence Stack.
  pause
  exit /b 1
)

where npm.cmd >nul 2>nul || (
  echo npm.cmd was not found. Reinstall Node.js, then run this file again.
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
echo Serving the built site - fast start. After editing content, run rebuild.bat.
echo Starting The Intelligence Stack at %URL%
echo Leave this window open while reviewing. Press Ctrl+C to stop.
echo.

start "" "%URL%"
call npm.cmd run preview -- --host 127.0.0.1 --port %PORT% --strictPort

rem When the server stops (MOVE37 Stop button or Ctrl+C), close this window so it
rem releases the log file and leaves nothing behind to block the next launch.
exit
