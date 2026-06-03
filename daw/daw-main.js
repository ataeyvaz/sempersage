const { BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

let dawWindow = null;

function createDAWWindow() {
  if (dawWindow) {
    dawWindow.focus();
    return dawWindow;
  }

  dawWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    title: 'Semper Sage · DAW Studio',
    backgroundColor: '#060606',
    webPreferences: {
      preload: path.join(__dirname, 'daw-preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  dawWindow.loadFile(path.join(__dirname, 'daw.html'));
  dawWindow.setMenuBarVisibility(false);

  dawWindow.on('closed', () => {
    dawWindow = null;
  });

  return dawWindow;
}

// IPC Handler'lar
function registerDAWHandlers(mainWin, ffmpegPath) {

  ipcMain.handle('daw:load-audio-dialog', async () => {
    const result = await dialog.showOpenDialog(dawWindow, {
      properties: ['openFile', 'multiSelections'],
      filters: [{
        name: 'Ses Dosyaları',
        extensions: ['mp3', 'wav', 'ogg', 'flac']
      }]
    });
    if (!result.canceled) return result.filePaths;
    return [];
  });

  ipcMain.handle('daw:save-file', async (event, data, filePath) => {
    try {
      fs.writeFileSync(filePath, data);
      return { success: true };
    } catch(err) {
      return { success: false, error: err.message };
    }
  });

  ipcMain.handle('daw:read-file', async (event, filePath) => {
    try {
      const data = fs.readFileSync(filePath);
      return { success: true, data: Array.from(data) };
    } catch(err) {
      return { success: false, error: err.message };
    }
  });

  ipcMain.handle('daw:select-folder', async () => {
    const result = await dialog.showOpenDialog(dawWindow, {
      properties: ['openDirectory'],
      title: 'Sample Klasörü Seç'
    });
    if (!result.canceled) return result.filePaths[0];
    return null;
  });

  ipcMain.handle('daw:list-folder', async (event, folderPath) => {
    try {
      const entries = fs.readdirSync(folderPath, { withFileTypes: true });
      const files = entries
        .filter(e => e.isFile())
        .map(e => ({
          name: e.name,
          path: path.join(folderPath, e.name)
        }));
      return files;
    } catch(err) {
      throw new Error(err.message);
    }
  });

  ipcMain.on('daw:close', () => {
    if (dawWindow) dawWindow.close();
  });

  ipcMain.on('daw:export-done', (event, mp3Path) => {
    if (mainWin) {
      mainWin.webContents.send('daw:export-done', mp3Path);
    }
  });
}

module.exports = { createDAWWindow, registerDAWHandlers };
