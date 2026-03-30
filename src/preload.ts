import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('feather', {
  getRuntimeInfo: () => ipcRenderer.invoke('app:get-runtime-info'),
});
