@echo off
setlocal
set "APP_DIR=%~dp0app"

cd /d "%APP_DIR%" || (
  echo Could not find app folder: "%APP_DIR%"
  pause
  exit /b 1
)

echo Rebuilding The Intelligence Stack ^(about a minute^)...
if exist "dist" rmdir /s /q "dist"
call npm.cmd run build || ( echo Build failed. & pause & exit /b 1 )

echo.
echo Done. Now run run.bat (local) or run-lan.bat (phone / same Wi-Fi) to view.
pause
