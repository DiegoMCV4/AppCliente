# start-all.ps1
# Script para iniciar API (.NET), frontend (Vite) y desktop (Electron) en ventanas separadas de PowerShell.
# Uso: Ejecutar este script desde la carpeta raíz del repo o doble clic.

$root = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "Iniciando servicios desde: $root"

# 1) API (.NET)
$apiCmd = "cd '$root'; dotnet restore AppointmentManager.Api.csproj; dotnet run --project AppointmentManager.Api.csproj"
Start-Process -FilePath powershell -ArgumentList ('-NoExit','-Command', $apiCmd) -WindowStyle Normal

# 2) Frontend (Vite)
$frontendCmd = "cd '$root\frontend'; if (-not (Test-Path node_modules)) { npm install } ; npm run dev"
Start-Process -FilePath powershell -ArgumentList ('-NoExit','-Command', $frontendCmd) -WindowStyle Normal

# 3) Desktop (Electron)
$desktopCmd = "cd '$root\desktop'; if (-not (Test-Path node_modules)) { npm install } ; npm start"
Start-Process -FilePath powershell -ArgumentList ('-NoExit','-Command', $desktopCmd) -WindowStyle Normal

Write-Host "Comandos iniciados. Revisa las ventanas de PowerShell abiertas para ver logs."