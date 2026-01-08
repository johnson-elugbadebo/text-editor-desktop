import { contextBridge, ipcRenderer } from 'electron/renderer';

// The following code exposes a global window.electronAPI variable to your renderer process.

// To send messages to the listener created in main.js, you can use the ipcRenderer.send API

contextBridge.exposeInMainWorld('electronAPI', {
  // Send message from Renderer process to Main process over channel name 'save' | (one-way) communication
  saveText: text => ipcRenderer.send('save', text),

  // Send a message from Main process to Renderer process over channel name 'saved'
  onSaved: callback => ipcRenderer.on('saved', callback),
  onMenuSave: callback => ipcRenderer.on('menu-save', callback),
});
