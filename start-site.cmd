@echo off
cd /d "%~dp0"
:restart
"C:\Program Files\nodejs\node.exe" node_modules\next\dist\bin\next start --hostname 127.0.0.1 --port 3000 >> next-live.log 2>> next-live.err.log
echo [%date% %time%] next exited with code %errorlevel%, restarting... >> next-live.log
timeout /t 2 /nobreak > nul
goto restart
