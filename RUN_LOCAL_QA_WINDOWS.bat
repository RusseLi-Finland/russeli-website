@echo off
setlocal
cd /d "%~dp0"
title RusseLi - local build and preview

echo ================================================
echo RusseLi - TECHNICAL BUILD AND LOCAL PREVIEW
echo ================================================
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js is not installed or is not in PATH.
  echo Install the current Node.js LTS version, restart Windows, and run this file again.
  echo Official site: https://nodejs.org/
  pause
  exit /b 1
)
where npm >nul 2>nul
if errorlevel 1 (
  echo ERROR: npm was not found. Reinstall Node.js LTS with npm included.
  pause
  exit /b 1
)

echo Node version:
node --version
echo npm version:
npm --version
echo.
if not exist package.json (
  echo ERROR: package.json was not found. Run this file from the extracted project folder.
  pause
  exit /b 1
)

echo [1/2] Installing project dependencies...
  npm install --no-audit --no-fund
if errorlevel 1 (
  echo.
  echo INSTALL FAILED. Check internet access and try again.
  echo No files on the live website have been changed.
  pause
  exit /b 1
)

echo.
echo [2/2] Building the production site...
npm run build
if errorlevel 1 (
  echo.
  echo BUILD FAILED. Please send the complete text from this window to ChatGPT.
  pause
  exit /b 1
)

if not exist dist\index.html (
  echo ERROR: Build command finished but dist\index.html is missing.
  pause
  exit /b 1
)

echo.
echo BUILD SUCCESSFUL. Starting local preview...
start "RusseLi Preview Server" cmd /k "cd /d "%~dp0" ^&^& npm run preview -- --host 127.0.0.1"
timeout /t 5 /nobreak >nul
start "" http://127.0.0.1:4321/
echo.
echo The preview should open in your browser.
echo Check the pages using the checklist LOCAL_VISUAL_QA_RU.md.
echo To stop the preview, close the RusseLi Preview Server window.
echo This is a local preview only. Nothing was published online.
pause
endlocal
