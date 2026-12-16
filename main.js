const { app, BrowserWindow, Menu, shell, dialog } = require('electron');
const path = require('path');

let mainWindow;
const appDir = path.join(__dirname, 'app');
const eventCode = 'DEZCM2FL56';

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440, height: 900, minWidth: 900, minHeight: 620,
    backgroundColor: '#21050d', show: false,
    autoHideMenuBar: false,
    icon: path.join(__dirname, 'build', 'icon.ico'),
    title: 'FESTIVO — Ёлка желаний',
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  mainWindow.loadFile(path.join(appDir, 'index.html'), { query: { mode: 'tree', code: eventCode } });
  mainWindow.once('ready-to-show', () => mainWindow.show());
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
}
function openAdmin() {
  const win = new BrowserWindow({
    width: 1180, height: 820, minWidth: 800, minHeight: 600,
    parent: mainWindow, backgroundColor: '#18080e',
    icon: path.join(__dirname, 'build', 'icon.ico'),
    title: 'FESTIVO — Панель ведущего',
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  win.loadFile(path.join(appDir, 'admin.html'));
}
function openGuestPreview() {
  const win = new BrowserWindow({
    width: 500, height: 820, minWidth: 360, minHeight: 600,
    parent: mainWindow, backgroundColor: '#21050d',
    icon: path.join(__dirname, 'build', 'icon.ico'),
    title: 'FESTIVO — Страница гостя',
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  win.loadFile(path.join(appDir, 'index.html'), { query: { mode: 'guest', code: eventCode } });
}
app.whenReady().then(() => {
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: 'FESTIVO', submenu: [
      { label: 'Экран ёлки', click: () => mainWindow?.loadFile(path.join(appDir, 'index.html'), { query: { mode: 'tree', code: eventCode } }) },
      { label: 'Панель ведущего', click: openAdmin },
      { label: 'Страница гостя (предпросмотр)', click: openGuestPreview },
      { type: 'separator' }, { role: 'quit', label: 'Выход' }
    ]},
    { label: 'Окно', submenu: [{ role: 'reload', label: 'Обновить экран' }, { role: 'togglefullscreen', label: 'Полный экран' }] },
    { label: 'Помощь', submenu: [
      { label: 'О проекте', click: () => dialog.showMessageBox({
        type: 'info', title: 'FESTIVO — Ёлка желаний',
        message: 'FESTIVO — Ёлка желаний',
        detail: 'Версия 1.0.0\nS&A Family Event\n\nДля отправки фотографий гостями веб-страницы проекта должны быть опубликованы на HTTPS-хостинге.'
      }) }
    ]}
  ]));
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
