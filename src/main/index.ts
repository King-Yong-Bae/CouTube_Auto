import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'fs'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import { chromium } from 'playwright'

// Config 파일 경로
const getConfigPath = (): string => {
  const userDataPath = app.getPath('userData')
  return join(userDataPath, 'config.ini')
}

// INI 파일 파싱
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
        // 따옴표 제거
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

// INI 파일 생성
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

// const { chromium } = require('playwright');

function createWindow(): void {
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.electron')
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // IPC test
  ipcMain.on('ping', () => console.log('pong'))

  createWindow()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// Coupang Api Auto Playwright Handler
// Coupang Auto Playwright Handler
ipcMain.handle('go-coupang', async () => {
  const browser = await chromium.launch({ 
    headless: false, 
    args: ['--start-maximized'] // 브라우저 최대화 (요소를 잘 찾기 위해)
  });

  const context = await browser.newContext({
    viewport: null, 
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36'
  });

  const page = await context.newPage();
  await page.goto('https://partners.coupang.com/#login');
});


// YouTube Auto Playwright Handler
ipcMain.handle('go-youtube', async () => {

});

// Config 파일 읽기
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

// Config 파일 저장
ipcMain.handle('save-config', async (_event, section: string, key: string, value: string) => {
  try {
    const configPath = getConfigPath()
    let config: Record<string, Record<string, string>> = {}

    // 기존 파일이 있으면 읽기
    if (existsSync(configPath)) {
      const content = readFileSync(configPath, 'utf-8')
      config = parseINI(content)
    }

    // 섹션이 없으면 생성
    if (!config[section]) {
      config[section] = {}
    }

    // 값 설정
    config[section][key] = value

    // 파일 저장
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