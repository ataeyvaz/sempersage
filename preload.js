const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('audioRecorder', {
  convertToMp3:    (webmPath, mp3Path) => ipcRenderer.invoke('convert-to-mp3', webmPath, mp3Path),
  getTempPath:     ()                  => ipcRenderer.invoke('get-temp-path'),
  getDocumentsPath: ()                 => ipcRenderer.invoke('get-documents-path'),
  selectFolder:    ()                  => ipcRenderer.invoke('select-folder'),
  openFolder:      (p)                 => ipcRenderer.invoke('open-folder', p),
  saveWebm:        (buffer, tempPath)  => ipcRenderer.invoke('save-webm', buffer, tempPath),
  getDesktopSources:   ()              => ipcRenderer.invoke('get-desktop-sources'),
  getUniqueFilepath:   (folderPath, fileName) => ipcRenderer.invoke('get-unique-filepath', folderPath, fileName),
  getDesktopPath:      ()              => ipcRenderer.invoke('get-desktop-path'),
  convertToMp4:        (webmPath, mp4Path) => ipcRenderer.invoke('convert-to-mp4', webmPath, mp4Path),
  updateTray:          (isRecording)   => ipcRenderer.invoke('update-tray', isRecording),
  onHotkeyStart:       (cb)            => ipcRenderer.on('hotkey-start-recording', cb),
  onHotkeyStop:        (cb)            => ipcRenderer.on('hotkey-stop-recording', cb),
  onOpenRecordFolder:  (cb)            => ipcRenderer.on('open-record-folder', cb),
  openDAW:             ()              => ipcRenderer.invoke('open-daw'),
});
