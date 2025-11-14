# Appointment Manager - Frontend y Desktop (Electron)

Este repo contiene la API (.NET 9) y añadí un frontend minimal en React+Vite y un wrapper Electron para escritorio.

Estructura añadida:
- `frontend/` - React + Vite (TypeScript). Interfaz mínima que lista `api/citas`.
- `desktop/` - Proyecto mínimo de Electron que carga el dev server de Vite o la `frontend/dist/index.html` cuando está construida.

Instrucciones rápidas (Windows PowerShell):

1) Ejecutar la API (desde la raíz del repo):

```powershell
cd 'C:\Users\1150070020\Downloads\API REST'
# (ya lo arrancaste antes)
dotnet run --project AppointmentManager.Api.csproj
```

2) Arrancar el frontend:

```powershell
cd 'C:\Users\1150070020\Downloads\API REST\frontend'
npm install
npm run dev
```

Abre en el navegador: http://localhost:5173 — la app llama a `http://localhost:5000/api/citas` por defecto.

3) Ejecutar la app de escritorio (opcional):

- En desarrollo: abre otra terminal, arranca el dev server del frontend (paso 2) y luego:

```powershell
cd 'C:\Users\1150070020\Downloads\API REST\desktop'
npm install
npm start
```

- Para ejecutar una app de escritorio empacada, primero genera la build del frontend:

```powershell
cd frontend
npm run build
```

Luego en `desktop` ejecuta `npm start` y Electron cargará `../frontend/dist/index.html`.

Notas:
- Si tu API utiliza otro puerto cambia la `baseURL` en `frontend/src/api.ts`.
- Para una app de escritorio nativa con .NET considerar crear un proyecto WPF o .NET MAUI; aquí usé Electron para rapidez y reuso del frontend.

Si quieres, continúo con:
- añadir páginas CRUD completas (crear/editar citas, clientes, profesionales, servicios),
- añadir autenticación básica, o
- generar una build de ejemplo y empaquetarla.

Dime qué prefieres que haga a continuación.
