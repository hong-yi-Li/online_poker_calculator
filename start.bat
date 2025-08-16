@echo off
echo Starting Poker Calculator...

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo Node.js is not installed. Please install Node.js 14+ first.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo Installing Node.js dependencies...
npm install

echo Starting React frontend...
npm start

echo Poker Calculator stopped.
pause 