const { app, BrowserWindow, ipcMain, dialog, shell, desktopCapturer,
        Tray, Menu, nativeImage } = require('electron');
const path = require('path');
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const ffmpegPath = path.join(__dirname, 'bin', 'ffmpeg.exe');
const { createDAWWindow, registerDAWHandlers } = require('./daw/daw-main');

let win = null;
let tray = null;
let isRecordingActive = false;

function createWindow() {
  win = new BrowserWindow({
    width: 1100,
    height: 750,
    minWidth: 900,
    minHeight: 650,
    title: 'Semper Sage · Video Studio',
    backgroundColor: '#E8E1D5',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    icon: path.join(__dirname, 'src/assets/icon.png')
  })

  win.loadFile('src/index.html')
  win.setMenuBarVisibility(false)
}

function createTray() {
  const icon = nativeImage.createEmpty();
  tray = new Tray(icon);
  tray.setToolTip('Semper Sage Studio');
  updateTrayMenu(false);
}

function updateTrayMenu(isRecording) {
  const menu = Menu.buildFromTemplate([
    {
      label: isRecording ? '⏹ Kaydı Durdur' : '⏺ Kayıt Başlat',
      click: () => {
        if (isRecording) {
          win.webContents.send('hotkey-stop-recording');
        } else {
          win.webContents.send('hotkey-start-recording');
        }
      }
    },
    { type: 'separator' },
    {
      label: '📂 Kayıt Klasörünü Aç',
      click: () => win.webContents.send('open-record-folder')
    },
    { type: 'separator' },
    {
      label: '🖥 Uygulamayı Göster',
      click: () => { win.show(); win.focus(); }
    },
    {
      label: '❌ Kapat',
      click: () => app.quit()
    }
  ]);
  tray.setContextMenu(menu);
}

app.whenReady().then(() => {
  createWindow()
  createTray()
  registerDAWHandlers(win, ffmpegPath)

  ipcMain.handle('open-daw', () => {
    createDAWWindow();
  });

  ipcMain.handle('update-tray', (event, isRecording) => {
    isRecordingActive = isRecording;
    updateTrayMenu(isRecording);
  });

  ipcMain.handle('get-documents-path', () => {
    const docsPath = app.getPath('documents');
    const savePath = path.join(docsPath, 'SemperSageMP3');
    if (!fs.existsSync(savePath)) {
      fs.mkdirSync(savePath, { recursive: true });
    }
    return savePath;
  });

  ipcMain.handle('select-folder', async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openDirectory'],
      title: 'Kayıt Klasörü Seç'
    });
    if (!result.canceled) return result.filePaths[0];
    return null;
  });

  ipcMain.handle('open-folder', (event, folderPath) => {
    shell.openPath(folderPath);
  });

  ipcMain.handle('get-desktop-sources', async () => {
    const sources = await desktopCapturer.getSources({ types: ['screen'] });
    return sources.map(s => ({ id: s.id, name: s.name }));
  });

  ipcMain.handle('get-temp-path', () => {
    return path.join(os.tmpdir(), 'sempersage-temp.webm');
  });

  ipcMain.handle('save-webm', async (event, buffer, tempPath) => {
    try {
      fs.writeFileSync(tempPath, Buffer.from(buffer));
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  });

  ipcMain.handle('convert-to-mp3', async (event, webmPath, mp3Path) => {
    return new Promise((resolve) => {
      const proc = spawn(ffmpegPath, [
        '-i', webmPath,
        '-acodec', 'libmp3lame',
        '-ab', '320k',
        '-ar', '44100',
        '-y',
        mp3Path
      ]);

      proc.stderr.on('data', d => console.log('FFmpeg:', d.toString()));

      proc.on('close', (code) => {
        try { fs.unlinkSync(webmPath); } catch (e) {}
        resolve({ success: code === 0, filePath: mp3Path });
      });

      proc.on('error', (err) => {
        resolve({ success: false, error: err.message });
      });
    });
  });

  ipcMain.handle('get-desktop-path', () => {
    return app.getPath('desktop');
  });

  ipcMain.handle('check-file-exists', async (event, filePath) => {
    return fs.existsSync(filePath);
  });

  ipcMain.handle('get-unique-filepath', async (event, folderPath, fileName) => {
    const ext = '.mp3';
    let baseName = fileName.replace(/\.mp3$/i, '');
    let finalPath = path.join(folderPath, baseName + ext);

    if (!fs.existsSync(finalPath)) {
      return finalPath;
    }

    // Dosya var — numara ekle
    let counter = 1;
    while (true) {
      const numbered = baseName + '_' + String(counter).padStart(3, '0') + ext;
      finalPath = path.join(folderPath, numbered);
      if (!fs.existsSync(finalPath)) {
        return finalPath;
      }
      counter++;
    }
  });

  ipcMain.handle('convert-to-mp4', async (event, webmPath, mp4Path) => {
    return new Promise((resolve) => {
      const proc = spawn(ffmpegPath, [
        '-i', webmPath,
        '-c:v', 'libx264',
        '-preset', 'slow',
        '-crf', '18',
        '-c:a', 'aac',
        '-b:a', '320k',
        '-movflags', '+faststart',
        '-y',
        mp4Path
      ]);

      proc.stderr.on('data', d => console.log('FFmpeg MP4:', d.toString()));

      proc.on('close', (code) => {
        resolve({ success: code === 0, filePath: mp4Path });
      });

      proc.on('error', (err) => {
        resolve({ success: false, error: err.message });
      });
    });
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
