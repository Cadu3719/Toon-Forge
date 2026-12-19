const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('TFDesktop', {
  isDesktop: true,
  platform: process.platform,
  arch: process.arch,
});
