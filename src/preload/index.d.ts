import { ElectronAPI } from '@electron-toolkit/preload'

export type ConfigData = Record<string, Record<string, string>>

interface Api {
  goCoupang: () => Promise<void>
  loadConfig: () => Promise<{ success: boolean; data?: ConfigData; error?: string }>
  saveConfig: (section: string, key: string, value: string) => Promise<{ success: boolean; error?: string }>
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: Api
  }
}
