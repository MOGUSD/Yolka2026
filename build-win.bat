@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ==========================================
echo   FESTIVO — Ёлка желаний / Сборка Windows
echo ==========================================
where node >nul 2>nul
if errorlevel 1 (
  echo ОШИБКА: Node.js не установлен.
  echo Установите LTS-версию с https://nodejs.org/
  pause
  exit /b 1
)
echo Устанавливаем зависимости. Нужен интернет...
call npm install --no-audit --no-fund
if errorlevel 1 (
  echo Не удалось установить зависимости.
  pause
  exit /b 1
)
echo Собираем Windows EXE...
call npm run dist:win
if errorlevel 1 (
  echo Сборка завершилась с ошибкой.
  pause
  exit /b 1
)
echo ГОТОВО! EXE находится в папке dist.
pause
