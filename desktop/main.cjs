const { app, BrowserWindow, shell, session, dialog } = require('electron');
const http = require('http');
const fs = require('fs');
const path = require('path');

try { app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required'); } catch {}

const PREFERRED_PORT = 47831;
const CUSTOM_EXT_RE = /\.(forge|toonblush|tooneraser|toonbrush|forgegrad)$/i;
const DOC_ROOT_NAME = 'Toon Forge';
const DOC_SUBS = ['Projects', 'Films', 'Brushes', 'Gradients', 'Fonts'];

function ensureDocumentsFolders() {
  try {
    const base = path.join(app.getPath('documents'), DOC_ROOT_NAME);
    for (const sub of DOC_SUBS) {
      fs.mkdirSync(path.join(base, sub), { recursive: true });
    }
    return base;
  } catch {
    return null;
  }
}

function docSubdirForFile(filename) {
  const low = String(filename || '').toLowerCase();
  if (low.endsWith('.forge')) return 'Projects';
  if (/\.(toonblush|tooneraser|toonbrush)$/.test(low)) return 'Brushes';
  if (low.endsWith('.forgegrad')) return 'Gradients';
  if (/\.(ttf|otf|woff2?)$/.test(low)) return 'Fonts';
  if (/\.(mp4|webm|gif|png|jpe?g|webp|zip)$/.test(low)) return 'Films';
  return null;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.wasm': 'application/wasm',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

let server = null;
let mainWindow = null;

function resolveWebRoot() {
  const packagedWeb = path.join(__dirname, 'web');
  if (fs.existsSync(path.join(packagedWeb, 'index.html'))) {
    return packagedWeb;
  }
  const devDist = path.join(__dirname, '..', 'dist');
  if (fs.existsSync(path.join(devDist, 'index.html'))) {
    return devDist;
  }
  return null;
}

function resolveIconPath() {
  const localIcon = path.join(__dirname, 'icon.png');
  if (fs.existsSync(localIcon)) return localIcon;
  const pubIcon = path.join(__dirname, '..', 'public', 'pwa-512x512.png');
  if (fs.existsSync(pubIcon)) return pubIcon;
  return undefined;
}

function sendFile(res, filePath, isHead) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': ext === '.html' || filePath.endsWith('sw.js') ? 'no-cache' : 'public, max-age=3600',
  });
  if (isHead) {
    res.end();
    return;
  }
  const stream = fs.createReadStream(filePath);
  stream.on('error', () => {
    if (!res.headersSent) res.writeHead(500);
    res.end('Internal server error');
  });
  stream.pipe(res);
}

function startStaticServer(webRoot) {
  const resolvedRoot = path.resolve(webRoot);
  const indexHtml = path.join(resolvedRoot, 'index.html');

  const createHandler = (req, res) => {
    try {
      const method = req.method || 'GET';
      if (method !== 'GET' && method !== 'HEAD') {
        res.writeHead(405);
        res.end('Method not allowed');
        return;
      }

      const rawUrl = (req.url || '/').split('?')[0].split('#')[0];
      let decodedPath;
      try {
        decodedPath = decodeURIComponent(rawUrl);
      } catch {
        res.writeHead(400);
        res.end('Bad request');
        return;
      }

      if (decodedPath.startsWith('/assets/aistudio')) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }

      const relativePath = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^\/+/, '');
      const candidate = path.resolve(resolvedRoot, relativePath);

      if (candidate !== resolvedRoot && !candidate.startsWith(resolvedRoot + path.sep)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }

      fs.stat(candidate, (err, stats) => {
        if (!err && stats.isFile()) {
          sendFile(res, candidate, method === 'HEAD');
          return;
        }
        if (!path.extname(relativePath) && fs.existsSync(indexHtml)) {
          sendFile(res, indexHtml, method === 'HEAD');
          return;
        }
        res.writeHead(404);
        res.end('Not found');
      });
    } catch {
      res.writeHead(500);
      res.end('Internal server error');
    }
  };

  return new Promise((resolve, reject) => {
    const tryListen = (port) => {
      const srv = http.createServer(createHandler);
      srv.once('error', (err) => {
        if (err && err.code === 'EADDRINUSE' && port !== 0) {
          tryListen(0);
          return;
        }
        reject(err);
      });
      srv.listen(port, '127.0.0.1', () => {
        server = srv;
        const addr = srv.address();
        resolve(`http://127.0.0.1:${addr.port}`);
      });
    };
    tryListen(PREFERRED_PORT);
  });
}

function isSafeExternalUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:';
  } catch {
    return false;
  }
}

function createWindow(appUrl) {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 800,
    minHeight: 520,
    backgroundColor: '#1d1d1f',
    title: 'Toon Forge',
    icon: resolveIconPath(),
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
    },
  });

  mainWindow.once('ready-to-show', () => {
    if (mainWindow) mainWindow.show();
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (isSafeExternalUrl(url) && !url.startsWith(appUrl)) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith(appUrl)) {
      event.preventDefault();
      if (isSafeExternalUrl(url)) {
        shell.openExternal(url);
      }
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  mainWindow.loadURL(appUrl);
}

const gotSingleLock = app.requestSingleInstanceLock();
if (!gotSingleLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(async () => {
    const webRoot = resolveWebRoot();
    if (!webRoot) {
      dialog.showErrorBox(
        'Toon Forge',
        'Web bundle not found. Run "npm run build" in the repository root before starting the desktop app.'
      );
      app.quit();
      return;
    }

    const docsRoot = ensureDocumentsFolders();

    // Route exports & saves into Documents/Toon Forge/{Projects,Films,Brushes,Gradients,Fonts}
    session.defaultSession.on('will-download', (_event, item) => {
      const suggested = item.getFilename();
      if (!suggested) return;
      const sub = docSubdirForFile(suggested);
      const ext = path.extname(suggested);
      const targetDir = (docsRoot && sub)
        ? path.join(docsRoot, sub)
        : app.getPath('downloads');
      try { fs.mkdirSync(targetDir, { recursive: true }); } catch {}
      if (CUSTOM_EXT_RE.test(suggested)) {
        item.setSaveDialogOptions({
          title: 'Save Toon Forge file',
          defaultPath: path.join(targetDir, suggested),
          filters: [{ name: `Toon Forge (${ext})`, extensions: [ext.slice(1)] }],
        });
      } else if (sub && docsRoot) {
        item.setSaveDialogOptions({
          title: `Save to Toon Forge/${sub}`,
          defaultPath: path.join(targetDir, suggested),
        });
      }
    });

    const appUrl = await startStaticServer(webRoot);
    createWindow(appUrl);

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        createWindow(appUrl);
      }
    });
  });

  app.on('before-quit', () => {
    if (server) {
      try {
        server.close();
      } catch {}
      server = null;
    }
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
      app.quit();
    }
  });
}
