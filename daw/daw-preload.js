const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('dawBridge', {
  // Ses dosyası yükleme
  loadAudioFile: () => ipcRenderer.invoke('daw:load-audio-dialog'),

  // FFmpeg
  runFFmpeg: (args) => ipcRenderer.invoke('daw:request-ffmpeg', args),

  // Dosya işlemleri
  saveFile: (data, path) => ipcRenderer.invoke('daw:save-file', data, path),
  readFile: (path) => ipcRenderer.invoke('daw:read-file', path),
  getTempPath: () => ipcRenderer.invoke('get-temp-path'),
  getDocumentsPath: () => ipcRenderer.invoke('get-documents-path'),
  selectFolder: () => ipcRenderer.invoke('daw:select-folder'),
  listFolder: (path) => ipcRenderer.invoke('daw:list-folder', path),

  // Ana uygulama ile iletişim
  exportDone: (mp3Path) => ipcRenderer.send('daw:export-done', mp3Path),
  onLoadAudio: (cb) => ipcRenderer.on('daw:load-audio', (e, path) => cb(path)),

  // Pencere
  closeWindow: () => ipcRenderer.send('daw:close')
});
