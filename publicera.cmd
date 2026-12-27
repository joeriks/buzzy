@echo off
rem Bygger och skickar spelet till Radxan. Alla val star i publicera.py.
where py >nul 2>nul
if errorlevel 1 (python "%~dp0publicera.py" %*) else (py -3 "%~dp0publicera.py" %*)
