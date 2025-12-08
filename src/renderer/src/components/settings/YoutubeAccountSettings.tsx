import React from 'react'

export type YoutubeAccount = {
  id: string
  password: string
  channelId: string
}

type Props = {
  accounts: YoutubeAccount[]
  onChange: (index: number, field: keyof YoutubeAccount, value: string) => void
  onSave: () => void
}

const YoutubeAccountSettings = ({ accounts, onChange, onSave }: Props): React.JSX.Element => {
  return (
    <div className="space-y-6">
      {accounts.map((account, index) => (
        <div key={index} className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-gray-800 mb-3">유튜브 계정 {index + 1}</h4>

          <div className="space-y-3">
            <div className="flex items-center">
              <label className="w-20 text-sm font-medium text-gray-700">아이디</label>
              <input
                type="text"
                value={account.id}
                onChange={(e) => onChange(index, 'id', e.target.value)}
                placeholder="이메일 주소를 입력하세요"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center">
              <label className="w-20 text-sm font-medium text-gray-700">비밀번호</label>
              <input
                type="password"
                value={account.password}
                onChange={(e) => onChange(index, 'password', e.target.value)}
                placeholder="비밀번호를 입력하세요"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center">
              <label className="w-20 text-sm font-medium text-gray-700">채널아이디</label>
              <input
                type="text"
                value={account.channelId}
                onChange={(e) => onChange(index, 'channelId', e.target.value)}
                placeholder="채널 아이디를 입력하세요"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      ))}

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

export default YoutubeAccountSettings
