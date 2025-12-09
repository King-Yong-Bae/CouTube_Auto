import { ElectronAPI } from '@electron-toolkit/preload'

export type ConfigData = Record<string, Record<string, string>>

export type CoupangPartnerInfo = {
  collectMode: 'API' | 'WEB'
  accessKey: string
  secretKey: string
  channelId: string
}

interface Api {
  goCoupang: () => Promise<void>
  loadConfig: () => Promise<{ success: boolean; data?: ConfigData; error?: string }>
  // 오버로드: 객체로 저장 또는 개별 필드로 저장
  saveConfig: (
    sectionOrData: string | CoupangPartnerInfo,
    key?: string,
    value?: string
  ) => Promise<{ success: boolean; error?: string }>
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: Api
  }
}
