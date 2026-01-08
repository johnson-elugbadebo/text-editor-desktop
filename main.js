import { dialog } from 'electron';
import { app, BrowserWindow, ipcMain, Menu } from 'electron/main';
import { shell } from 'electron/common';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeFile } from 'node:fs';
const __dirname = path.dirname(fileURLToPath(import.meta.url));

let win;
let filePath = undefined;

// main process sends a message to the renderer using win.webContents.send('saved', 'success') or win.webContents.send('saved', 'error')

const isMac = process.platform === 'darwin';
const template = [
  // { role: 'appMenu' }
  ...(isMac
    ? [
        {
          label: app.name,
          submenu: [
            { role: 'about' },
            { type: 'separator' },
            { role: 'services' },
            { type: 'separator' },
            { role: 'hide' },
            { role: 'hideOthers' },
            { role: 'unhide' },
            { type: 'separator' },
            { role: 'quit' },
          ],
        },
      ]
    : []),
  // { role: 'fileMenu' }
  {
    label: 'File',
    submenu: [
      {
        label: 'Save',
        accelerator: 'CmdOrCtrl+S',
        click: () => {
          win.webContents.send('menu-save');
        },
      },
      {
        label: 'Save As...',
        accelerator: 'CmdOrCtrl+Shift+S',
        click: () => {
          // Reset filepath to force showing the save dialog
          filePath = undefined;
          win.webContents.send('menu-save');
        },
      },
      { type: 'separator' },
      isMac ? { role: 'close' } : { role: 'quit' },
    ],
  },
  // { role: 'editMenu' }
  {
    label: 'Edit',
    submenu: [
      { role: 'undo' },
      { role: 'redo' },
      { type: 'separator' },
      { role: 'cut' },
      { role: 'copy' },
      { role: 'paste' },
      ...(isMac
        ? [
            { role: 'pasteAndMatchStyle' },
            { role: 'delete' },
            { role: 'selectAll' },
            { type: 'separator' },
            {
              label: 'Speech',
              submenu: [{ role: 'startSpeaking' }, { role: 'stopSpeaking' }],
            },
          ]
        : [{ role: 'delete' }, { type: 'separator' }, { role: 'selectAll' }]),
    ],
  },
  // { role: 'viewMenu' }
  {
    label: 'View',
    submenu: [
      { role: 'reload' },
      { role: 'forceReload' },
      { role: 'toggleDevTools' },
      { type: 'separator' },
      { role: 'resetZoom' },
      { role: 'zoomIn' },
      { role: 'zoomOut' },
      { type: 'separator' },
      { role: 'togglefullscreen' },
    ],
  },
  // { role: 'windowMenu' }
  {
    label: 'Window',
    submenu: [
      { role: 'minimize' },
      { role: 'zoom' },
      ...(isMac
        ? [{ type: 'separator' }, { role: 'front' }, { type: 'separator' }, { role: 'window' }]
        : [{ role: 'close' }]),
    ],
  },
  {
    role: 'help',
    submenu: [
      {
        label: 'Learn More',
        click: async () => {
          await shell.openExternal('https://electronjs.org');
        },
      },
    ],
  },
];

function writeToFile(pathname, data) {
  writeFile(pathname, data, err => {
    if (err) {
      console.error(`Error saving file: ${err}`);
      win.webContents.send('saved', 'error');
      return;
    }
    console.log(`The file has been saved to: ${pathname}`);
    win.webContents.send('saved', 'success');
  });
}

async function handleSaveText(event, text) {
  console.log(text);
  try {
    // If filepath is already established, use it directly
    if (filePath) {
      writeToFile(filePath, text);
      return;
    }

    // Otherwise show the save dialog
    const result = await dialog.showSaveDialog(win, {
      defaultPath: 'filename.txt',
      filters: [
        { name: 'Text Files', extensions: ['txt'] },
        { name: 'All Files', extensions: ['*'] },
      ],
    });

    if (!result.canceled && result.filePath) {
      // User selected a file path
      filePath = result.filePath; // Store the filepath for future use
      writeToFile(result.filePath, text);
    } else {
      console.log('Save was canceled');
    }
  } catch (error) {
    console.error('An error occurred:', error);
  }
}

function createWindow() {
  win = new BrowserWindow({
    width: 800,
    height: 600,
    // titleBarStyle: "hidden",
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  win.loadFile('index.html');
  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

app.whenReady().then(() => {
  // console.log('app is ready');

  // Listen for events with ipcMain.on
  // Set an IPC listener on the 'save' channel with the ipcMain.on API
  ipcMain.on('save', handleSaveText);
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
