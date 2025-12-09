import { app, ipcMain } from 'electron'
import { join } from 'path'
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'fs'

const getConfigPath = (): string => {
  const userDataPath = app.getPath('userData')
  return join(userDataPath, 'config.ini')
}

const parseINI = (content: string): Record<string, Record<string, string>> => {
  const result: Record<string, Record<string, string>> = {}
  let currentSection = ''

  const lines = content.split('\n')
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith(';') || trimmed.startsWith('#')) continue

    const sectionMatch = trimmed.match(/^\[(.+)\]$/)
    if (sectionMatch) {
      currentSection = sectionMatch[1]
      result[currentSection] = {}
    } else if (currentSection) {
      const keyValueMatch = trimmed.match(/^([^=]+)=(.*)$/)
      if (keyValueMatch) {
        const key = keyValueMatch[1].trim()
        let value = keyValueMatch[2].trim()
        if ((value.startsWith('"') && value.endsWith('"')) ||
            (value.startsWith("'") && value.endsWith("'"))) {
          value = value.slice(1, -1)
        }
        result[currentSection][key] = value
      }
    }
  }
  return result
}

const stringifyINI = (data: Record<string, Record<string, string>>): string => {
  let result = ''
  for (const [section, values] of Object.entries(data)) {
    result += `[${section}]\n`
    for (const [key, value] of Object.entries(values)) {
      result += `${key}="${value}"\n`
    }
    result += '\n'
  }
  return result
}

export function setupSettingsHandlers(): void {
  // 설정 읽기
  ipcMain.handle('load-config', async () => {
    try {
      const configPath = getConfigPath()
      if (!existsSync(configPath)) {
        return { success: true, data: {} }
      }
      const content = readFileSync(configPath, 'utf-8')
      const config = parseINI(content)
      return { success: true, data: config }
    } catch (error) {
      console.error('Config 읽기 오류:', error)
      return { success: false, error: String(error) }
    }
  })

  // 설정 저장 (개별 필드)
  ipcMain.handle('save-config', async (_event, section: string, key: string, value: string) => {
    try {
      const configPath = getConfigPath()
      let config: Record<string, Record<string, string>> = {}

      if (existsSync(configPath)) {
        const content = readFileSync(configPath, 'utf-8')
        config = parseINI(content)
      }

      if (!config[section]) {
        config[section] = {}
      }

      config[section][key] = value

      const userDataPath = app.getPath('userData')
      if (!existsSync(userDataPath)) {
        mkdirSync(userDataPath, { recursive: true })
      }
      writeFileSync(configPath, stringifyINI(config), 'utf-8')

      return { success: true }
    } catch (error) {
      console.error('Config 저장 오류:', error)
      return { success: false, error: String(error) }
    }
  })

  // 설정 저장 (객체 전체)
  ipcMain.handle('save-config-object', async (_event, section: string, data: Record<string, string>) => {
    try {
      const configPath = getConfigPath()
      let config: Record<string, Record<string, string>> = {}

      if (existsSync(configPath)) {
        const content = readFileSync(configPath, 'utf-8')
        config = parseINI(content)
      }

      if (!config[section]) {
        config[section] = {}
      }

      for (const [key, value] of Object.entries(data)) {
        config[section][key] = value
      }

      const userDataPath = app.getPath('userData')
      if (!existsSync(userDataPath)) {
        mkdirSync(userDataPath, { recursive: true })
      }
      writeFileSync(configPath, stringifyINI(config), 'utf-8')

      return { success: true }
    } catch (error) {
      console.error('Config 저장 오류:', error)
      return { success: false, error: String(error) }
    }
  })
}
