Appointment Manager – Frontend y Aplicación de Escritorio (Electron)

Este proyecto incluye la API desarrollada en .NET 9, un frontend sencillo en React + Vite, y una pequeña aplicación de escritorio creada con Electron que reutiliza el mismo frontend.

Estructura del proyecto

frontend/ – Aplicación React (TypeScript) creada con Vite. Muestra una interfaz básica que consume el endpoint api/citas.

desktop/ – Proyecto mínimo con Electron. En modo desarrollo carga el servidor de Vite; cuando el frontend está compilado, abre el archivo frontend/dist/index.html.

Instructivo de uso (Windows – PowerShell)
1. Iniciar la API

Abrir PowerShell.

Moverse a la carpeta donde se encuentra la solución:

cd "C:\Users\1150070020\Downloads\API REST"


Ejecutar la API:

dotnet run --project AppointmentManager.Api.csproj


La API quedará disponible normalmente en:
http://localhost:5000

2. Iniciar el frontend (React + Vite)

En una nueva terminal, ir a la carpeta del frontend:

cd "C:\Users\1150070020\Downloads\API REST\frontend"


Instalar dependencias:

npm install


Iniciar el servidor de desarrollo:

npm run dev


La página se abrirá en:
http://localhost:5173

El frontend se comunica por defecto con la API mediante:
http://localhost:5000/api/citas

3. Ejecutar la aplicación de escritorio (Electron) – Opcional
Modo desarrollo

Mantener corriendo el frontend (paso 2).

Abrir otra terminal y entrar al proyecto de escritorio:

cd "C:\Users\1150070020\Downloads\API REST\desktop"


Instalar dependencias:

npm install


Iniciar Electron:

npm start

Modo empaquetado (cargar la build del frontend)

Generar la build del frontend:

cd frontend
npm run build


Volver al proyecto de escritorio y ejecutarlo:

cd ../desktop
npm start


Electron abrirá automáticamente el archivo:
../frontend/dist/index.html

Notas importantes

Si la API se ejecuta en otro puerto, hay que actualizar la URL base en:

frontend/src/api.ts


Si se prefiere una aplicación de escritorio 100% nativa con .NET, se puede considerar usar WPF o .NET MAUI. En este caso se eligió Electron para reutilizar el frontend y acelerar el desarrollo.
