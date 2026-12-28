@echo off
setlocal EnableExtensions
title Jekyll Development Server
cd /d "%~dp0"

set "SERVER_URL=http://127.0.0.1:4000"
set "SERVER_LOG=%TEMP%\jekyll-server-%RANDOM%.log"

echo ==========================================
echo          JEKYLL DEVELOPMENT SERVER
echo ==========================================
echo.

:: Check Ruby
where ruby >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Ruby is not installed or is not in PATH.
    echo.
    echo SETUP INSTRUCTIONS:
    echo 1. Visit https://rubyinstaller.org/
    echo 2. Download Ruby+Devkit for Windows.
    echo 3. Run the installer.
    echo 4. Complete the MSYS2 development toolchain setup.
    echo 5. Restart your terminal and run server.bat again.
    goto :error
)
echo [OK] Ruby found.

:: Check Bundler
where bundle >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Bundler is not installed.
    echo.
    echo SETUP INSTRUCTIONS:
    echo 1. Open Command Prompt.
    echo 2. Run: gem install bundler
    echo 3. Run server.bat again.
    goto :error
)
echo [OK] Bundler found.

:: Check Gemfile
if not exist "Gemfile" (
    echo [ERROR] No Gemfile found.
    echo.
    echo This script must be placed in the root of
    echo your Jekyll repository, alongside Gemfile.
    goto :error
)
echo [OK] Gemfile found.

:: Check project dependencies
echo.
echo Checking Jekyll dependencies...
call bundle check >nul 2>&1

if errorlevel 1 (
    echo.
    echo [WARNING] Some required Ruby gems are missing.
    echo.
    echo This is normal when running a freshly cloned repository.
    echo.
    echo Installing dependencies automatically...
    echo.

    call bundle install

    if errorlevel 1 (
        echo.
        echo [ERROR] Dependency installation failed.
        echo.
        echo POSSIBLE SOLUTIONS:
        echo 1. Check your internet connection.
        echo 2. Ensure Ruby+Devkit is installed.
        echo 3. Run: ridk install
        echo 4. Run: bundle install
        echo 5. Check the error messages above.
        goto :error
    )
)

echo [OK] Dependencies installed.
echo.
echo Starting Jekyll with LiveReload...
echo Website: %SERVER_URL%
echo.
echo The browser will open once the server is ready.
echo Press Ctrl+C in the server window to stop it.
echo.

:: Launch browser when Jekyll responds
start "" /b powershell -NoProfile -Command "$url='%SERVER_URL%'; for($i=0; $i -lt 120; $i++){try{$r=Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 2 -ErrorAction Stop; if($r.StatusCode -ge 200 -and $r.StatusCode -lt 500){Start-Process $url; exit}}catch{}; Start-Sleep -Seconds 1}"

:: Start Jekyll in the current console
call bundle exec jekyll serve --livereload

if errorlevel 1 (
    echo.
    echo [ERROR] Jekyll failed to start.
    echo.
    echo TROUBLESHOOTING:
    echo 1. Read the Jekyll error messages above.
    echo 2. Run: bundle install
    echo 3. Check whether port 4000 is already in use.
    echo 4. Check _config.yml for configuration errors.
    goto :error
)

echo.
echo Jekyll server stopped.
pause
exit /b 0

:error
echo.
echo ==========================================
echo             SETUP FAILED
echo ==========================================
echo.
echo Need help setting up Jekyll?
echo.
echo Ruby:   https://rubyinstaller.org/
echo Jekyll: https://jekyllrb.com/docs/installation/windows/
echo.
pause
exit /b 1