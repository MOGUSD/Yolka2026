const { app, BrowserWindow, Menu, shell, dialog } = require('electron');
const path = require('path');
let mainWindow;
const appDir = path.join(__dirname, 'app');
const eventCode = 'DEZCM2FL56';
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440, height: 900, minWidth: 900, minHeight: 620,
    backgroundColor: '#21050d', show: false, autoHideMenuBar: false,
    title: 'FESTIVO — Ёлка желаний',
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  mainWindow.loadFile(path.join(appDir, 'tree.html'), { query: { code: eventCode } });
  mainWindow.once('ready-to-show', () => mainWindow.show());
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
}
function openPage(file, title, width=1180, height=820) {
  const win = new BrowserWindow({ width, height, minWidth: 360, minHeight: 560, parent: mainWindow,
    backgroundColor: '#18080e', title, webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true } });
  win.loadFile(path.join(appDir, file), { query: { code: eventCode } });
}
app.whenReady().then(() => {
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: 'FESTIVO', submenu: [
      { label: 'Экран ёлки', click: () => mainWindow?.loadFile(path.join(appDir, 'tree.html'), { query: { code: eventCode } }) },
      { label: 'Панель ведущего', click: () => openPage('admin.html', 'FESTIVO — Панель ведущего') },
      { label: 'Страница гостя (предпросмотр)', click: () => openPage('guest.html', 'FESTIVO — Страница гостя', 500, 820) },
      { type: 'separator' }, { role: 'quit', label: 'Выход' }
    ]},
    { label: 'Окно', submenu: [{ role: 'reload', label: 'Обновить экран' }, { role: 'togglefullscreen', label: 'Полный экран' }] },
    { label: 'Помощь', submenu: [{ label: 'О проекте', click: () => dialog.showMessageBox({
      type: 'info', title: 'FESTIVO — Ёлка желаний', message: 'FESTIVO — Ёлка желаний',
      detail: 'Версия 1.0.0\nS&A Family Event\nГостевая отправка фото работает через опубликованную HTTPS-страницу.'
    })}]}
  ]));
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
