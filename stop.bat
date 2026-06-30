@echo off
setlocal
rem Stop any Intelligence Stack preview server (frees the port / releases file locks).
rem Covers the local port (4174) and the old PWRX port (4173) just in case.
set "PORTS=4174 4173"

for %%P in (%PORTS%) do (
  powershell -NoProfile -Command "Get-NetTCPConnection -State Listen -LocalPort %%P -ErrorAction SilentlyContinue | Select-Object -Expand OwningProcess -Unique | ForEach-Object { try { Stop-Process -Id $_ -Force -ErrorAction Stop; 'Stopped server on port %%P (PID ' + $_ + ')' } catch {} }"
)

echo.
echo Done. Any running preview server has been stopped.
pause
