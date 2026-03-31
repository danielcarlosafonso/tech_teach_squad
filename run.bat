@echo off
REM ============================================
REM  Tech Teach Squad - Script de Execucao
REM ============================================

echo.
echo ========================================
echo   Tech Teach Squad - Aprender Tecnologia
echo ========================================
echo.

REM Verificar se o tema foi fornecido
if "%~1"=="" (
    echo Uso: run.bat ^<tema^>
    echo.
    echo Exemplos:
    echo   run.bat react-hooks
    echo   run.bat python-fastapi
    echo.
    echo Temas disponiveis em: topics/
    echo.
    exit /b 1
)

set TEMA=%~1

echo Tema selecionado: %TEMA%
echo.

REM Verificar se o arquivo de tema existe
if not exist "topics\%TEMA%.yaml" (
    echo ERRO: Tema "%TEMA%" nao encontrado!
    echo Crie o arquivo topics\%TEMA%.yaml primeiro
    echo.
    echo Use o template exemplo: copy topics\exemplo.yaml topics\%TEMA%.yaml
    exit /b 1
)

echo.
echo ========================================
echo   Executando a squad...
echo ========================================
echo.

REM Executar a squad via expxagents
npx expxagents run tech-learn-squad --topic %TEMA%

echo.
echo ========================================
echo   Concluido!
echo ========================================
echo.
echo Verifique a pasta: hands-on\%TEMA%\
echo.
pause
