import React from 'react'

export type CoupangPartnerInfo = {
  collectMode: 'API' | 'WEB'
  accessKey: string
  secretKey: string
  channelId: string
}

type Props = {
  coupangInfo: CoupangPartnerInfo
  onChange: (field: keyof CoupangPartnerInfo, value: string) => void
  onSave: () => void
}

const CoupangPartnerSettings = ({ coupangInfo, onChange, onSave }: Props): React.JSX.Element => {
  return (
    <div className="space-y-4">
      <div className="flex items-center">
        <label className="w-28 text-sm font-medium text-gray-700">수집모드</label>
        <select
          value={coupangInfo.collectMode}
          onChange={(e) => onChange('collectMode', e.target.value as 'API' | 'WEB')}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="API">API</option>
          <option value="WEB">WEB</option>
        </select>
      </div>

      <div className="flex items-center">
        <label className="w-28 text-sm font-medium text-gray-700">Access Key</label>
        <input
          type="text"
          value={coupangInfo.accessKey}
          onChange={(e) => onChange('accessKey', e.target.value)}
          placeholder="Access Key를 입력하세요"
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex items-center">
        <label className="w-28 text-sm font-medium text-gray-700">Secret Key</label>
        <input
          type="password"
          value={coupangInfo.secretKey}
          onChange={(e) => onChange('secretKey', e.target.value)}
          placeholder="Secret Key를 입력하세요"
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mt-6 flex justify-center">
        <button
          onClick={onSave}
          className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-8 rounded-md transition"
        >
          등록
        </button>
      </div>
    </div>
  )
}

export default CoupangPartnerSettings
