import React, { useState, useEffect } from 'react'
import CoupangPartnerSettings, {
  CoupangPartnerInfo
} from '../components/settings/CoupangPartnerSettings'
import YoutubeAccountSettings, {
  YoutubeAccount
} from '../components/settings/YoutubeAccountSettings'

type TabType = 'coupang' | 'youtube'

// INI 파일에 저장되는 YouTube 계정 형식
type YoutubeUserIni = {
  id: string
  pw: string
  channelId?: string
}

const Settings = (): React.JSX.Element => {
  const [activeTab, setActiveTab] = useState<TabType>('coupang')

  const [coupangInfo, setCoupangInfo] = useState<CoupangPartnerInfo>({
    collectMode: 'API',
    accessKey: '',
    secretKey: '',
    channelId: ''
  })

  const [youtubeAccounts, setYoutubeAccounts] = useState<YoutubeAccount[]>([
    { id: '', password: '', channelId: '' },
    { id: '', password: '', channelId: '' },
    { id: '', password: '', channelId: '' },
    { id: '', password: '', channelId: '' },
    { id: '', password: '', channelId: '' }
  ])

  // 앱 시작 시 config.ini에서 설정 불러오기
  useEffect(() => {
    const loadSettings = async (): Promise<void> => {
      try {
        const result = await window.api.loadConfig()
        if (result.success && result.data) {
          // 쿠팡 파트너스 정보 불러오기
          if (result.data['COUPANG']) {
            const coupang = result.data['COUPANG']
            setCoupangInfo({
              collectMode: (coupang.collectMode as 'API' | 'WEB') || 'API',
              accessKey: coupang.accessKey || '',
              secretKey: coupang.secretKey || '',
              channelId: coupang.channelId || ''
            })
          }

          // 유튜브 계정 정보 불러오기
          if (result.data['YOUTUBE']?.users) {
            try {
              const users: YoutubeUserIni[] = JSON.parse(result.data['YOUTUBE'].users)
              const accounts: YoutubeAccount[] = users.map((user) => ({
                id: user.id,
                password: user.pw,
                channelId: user.channelId || ''
              }))
              // 5개 슬롯 유지
              while (accounts.length < 5) {
                accounts.push({ id: '', password: '', channelId: '' })
              }
              setYoutubeAccounts(accounts.slice(0, 5))
            } catch (e) {
              console.error('YouTube 계정 파싱 오류:', e)
            }
          }
        }
      } catch (error) {
        console.error('설정 불러오기 오류:', error)
      }
    }

    loadSettings()
  }, [])

  const handleCoupangChange = (field: keyof CoupangPartnerInfo, value: string) => {
    setCoupangInfo((prev) => ({ ...prev, [field]: value }))
  }

  const handleYoutubeChange = (index: number, field: keyof YoutubeAccount, value: string) => {
    setYoutubeAccounts((prev) => {
      const updated = [...prev]
      updated[index] = { ...updated[index], [field]: value }
      return updated
    })
  }

  const handleSave = async (): Promise<void> => {
    try {
      if (activeTab === 'coupang') {
        // 쿠팡 파트너스 정보 저장
        await window.api.saveConfig('COUPANG', 'collectMode', coupangInfo.collectMode)
        await window.api.saveConfig('COUPANG', 'accessKey', coupangInfo.accessKey)
        await window.api.saveConfig('COUPANG', 'secretKey', coupangInfo.secretKey)
        await window.api.saveConfig('COUPANG', 'channelId', coupangInfo.channelId)
        alert('쿠팡 파트너스 정보가 저장되었습니다.')
      } else {
        // 유튜브 계정 정보 저장 (빈 계정 제외)
        const validAccounts = youtubeAccounts
          .filter((account) => account.id.trim() !== '')
          .map((account) => ({
            id: account.id,
            pw: account.password,
            channelId: account.channelId
          }))

        const usersJson = JSON.stringify(validAccounts)
        await window.api.saveConfig('YOUTUBE', 'users', usersJson)
        alert('유튜브 계정 정보가 저장되었습니다.')
      }
    } catch (error) {
      console.error('저장 오류:', error)
      alert('저장 중 오류가 발생했습니다.')
    }
  }

  const tabs = [
    { id: 'coupang' as TabType, label: '쿠팡파트너스 정보' },
    { id: 'youtube' as TabType, label: '계정설정' }
  ]

  return (
    <div className="bg-white rounded-lg shadow">
      {/* 탭 헤더 */}
      <div className="border-b border-gray-200">
        <nav className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-500 hover:text-gray-700 hover:border-b-2 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* 탭 콘텐츠 */}
      <div className="p-6">
        {activeTab === 'coupang' && (
          <CoupangPartnerSettings
            coupangInfo={coupangInfo}
            onChange={handleCoupangChange}
            onSave={handleSave}
          />
        )}

        {activeTab === 'youtube' && (
          <YoutubeAccountSettings
            accounts={youtubeAccounts}
            onChange={handleYoutubeChange}
            onSave={handleSave}
          />
        )}
      </div>
    </div>
  )
}

export default Settings
