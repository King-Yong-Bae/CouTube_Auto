import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

export type ConfigData = Record<string, Record<string, string>>

const api = {
  goCoupang: async (): Promise<void> => {
    return ipcRenderer.invoke('go-coupang')
  },
  loadConfig: async (): Promise<{ success: boolean; data?: ConfigData; error?: string }> => {
    return ipcRenderer.invoke('load-config')
  },
  saveConfig: async (
    section: string,
    key: string,
    value: string
  ): Promise<{ success: boolean; error?: string }> => {
    return ipcRenderer.invoke('save-config', section, key, value)
  }
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
