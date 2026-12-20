@echo off
setlocal
cd /d "%~dp0"
if not exist "index.html" (
  echo [CodeTrail] index.html not found.
  pause
  exit /b 1
)
start "" "%~dp0index.html"
endlocal
