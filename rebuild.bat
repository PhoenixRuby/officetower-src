@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 goto fail
node scripts/build.mjs --force
set "RC=%ERRORLEVEL%"
if not "%RC%"=="0" echo [FAIL] Exit code %RC%
pause
exit /b %RC%
:fail
echo [FAIL] Node.js 22+ required.
pause
exit /b 1
