@echo off
REM ==========================================
REM GESTOR - INICIADOR DO SERVIDOR
REM ==========================================

echo.
echo.
echo  ╔════════════════════════════════════════╗
echo  ║     GESTOR - PORTAL ADMINISTRATIVO     ║
echo  ║          INICIADOR DE SERVIDOR         ║
echo  ╚════════════════════════════════════════╝
echo.
echo.

REM Verificar se Node.js está instalado
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERRO] Node.js não foi encontrado!
    echo.
    echo Por favor, instale Node.js em: https://nodejs.org
    echo.
    pause
    exit /b 1
)

REM Verificar versão do Node.js
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo [OK] Node.js %NODE_VERSION% detectado
echo.

REM Verificar se node_modules existe
if not exist "node_modules" (
    echo [INFO] Instalando dependências (primeira execução)...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERRO] Falha ao instalar dependências
        pause
        exit /b 1
    )
    echo [OK] Dependências instaladas com sucesso!
    echo.
)

REM Iniciar o servidor
echo [INFO] Iniciando servidor...
echo.
echo ────────────────────────────────────────
call npm start
echo ────────────────────────────────────────
echo.
pause
