const { app, BrowserWindow } = require('electron')
const path = require('path')

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  })

  // Durante desarrollo carga el dev server de Vite
  const devUrl = 'http://localhost:5173'
  win.loadURL(devUrl).catch(() => {
    // Si no hay dev server, cargar la build (archivo index.html)
    const indexPath = path.join(__dirname, '..', 'frontend', 'dist', 'index.html')
    win.loadFile(indexPath)
  })
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit()
})
