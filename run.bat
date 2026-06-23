@echo off
setlocal

set "APP_DIR=%~dp0app"
set "PORT=4173"
set "URL=http://127.0.0.1:%PORT%/"

cd /d "%APP_DIR%" || (
  echo Could not find app folder: "%APP_DIR%"
  pause
  exit /b 1
)

where node >nul 2>nul || (
  echo Node.js is required to run The Intelligence Stack.
  echo Install Node.js 20 or newer, then run this file again.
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
  npm.cmd ci || (
    echo Dependency install failed.
    pause
    exit /b 1
  )
)

echo Building The Intelligence Stack...
npm.cmd run build || (
  echo Build failed.
  pause
  exit /b 1
)

echo.
echo Starting The Intelligence Stack at %URL%
echo Leave this window open while reviewing the site.
echo Press Ctrl+C in this window to stop the server.
echo.

start "" "%URL%"
npm.cmd run preview -- --host 127.0.0.1 --port %PORT% --strictPort

pause
