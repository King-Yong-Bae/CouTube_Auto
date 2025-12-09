import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

export type ConfigData = Record<string, Record<string, string>>

// 쿠팡 파트너스 정보 타입
export type CoupangPartnerInfo = {
  collectMode: 'API' | 'WEB'
  accessKey: string
  secretKey: string
  channelId: string
}

// API 정의
const api = {
  goCoupang: async (): Promise<void> => {
    return ipcRenderer.invoke('go-coupang')
  },
  loadConfig: async (): Promise<{ success: boolean; data?: ConfigData; error?: string }> => {
    return ipcRenderer.invoke('load-config')
  },
  // 오버로드: 객체로 저장 또는 개별 필드로 저장
  saveConfig: async (
    sectionOrData: string | CoupangPartnerInfo,
    key?: string,
    value?: string
  ): Promise<{ success: boolean; error?: string }> => {
    if (typeof sectionOrData === 'object') {
      // 객체로 전달된 경우 (CoupangPartnerInfo)
      return ipcRenderer.invoke('save-config-object', 'COUPANG', sectionOrData)
    }
    // 개별 필드로 전달된 경우
    return ipcRenderer.invoke('save-config', sectionOrData, key, value)
  }
}

// 안전한 컨텍스트에서 API 노출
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
