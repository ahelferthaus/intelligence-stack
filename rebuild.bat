@echo off
setlocal
set "APP_DIR=%~dp0app"
set "PORT=4174"

cd /d "%APP_DIR%" || (
  echo Could not find app folder: "%APP_DIR%"
  pause
  exit /b 1
)

rem Stop any running preview server first - it locks files in dist and would
rem otherwise cause "the process cannot access the file" when we clear dist.
powershell -NoProfile -Command "Get-NetTCPConnection -State Listen -LocalPort %PORT% -ErrorAction SilentlyContinue | Select-Object -Expand OwningProcess -Unique | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue }"

echo Rebuilding The Intelligence Stack ^(about a minute^)...
if exist "dist" rmdir /s /q "dist"
call npm.cmd run build || ( echo Build failed. & pause & exit /b 1 )

echo.
echo Done. Now run run.bat (local) or run-lan.bat (phone / same Wi-Fi) to view.
pause
