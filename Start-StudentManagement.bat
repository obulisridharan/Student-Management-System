
@echo off
title Student Management System

set "PROJECT_DIR=%~dp0"

echo =====================================
echo   STUDENT MANAGEMENT SYSTEM
echo =====================================

echo Starting Spring Boot Backend...
start "Student Backend" cmd /k "cd /d ""%PROJECT_DIR%BACKEND"" && mvnw.cmd spring-boot:run"

timeout /t 10 /nobreak >nul

echo Starting React Frontend...
start "Student Frontend" cmd /k "cd /d ""%PROJECT_DIR%FRONTEND"" && npm.cmd run dev"

timeout /t 5 /nobreak >nul

echo Opening Student Management System...
start http://localhost:5173/

echo Project startup commands launched.
