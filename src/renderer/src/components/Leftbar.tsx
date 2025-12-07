import React from 'react'

const LeftBar = (): React.JSX.Element => {
  return (
    <aside className="w-64 h-screen bg-slate-900 text-white flex flex-col flex-shrink-0">
      <div className="h-16 flex items-center justify-center border-b border-slate-700">
        <h1 className="text-xl font-bold tracking-wider">CouTube Auto</h1>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <button className="flex items-center w-full p-3 rounded-lg hover:bg-slate-800 transition-colors">
          <span className="mr-3">🏠</span>
          <span className="font-medium">대시보드</span>
        </button>

        <button className="flex items-center w-full p-3 rounded-lg hover:bg-slate-800 transition-colors">
          <span className="mr-3">🔎</span>
          <span className="font-medium">상품 검색</span>
        </button>

        <button className="flex items-center w-full p-3 rounded-lg hover:bg-slate-800 transition-colors">
          <span className="mr-3">🎬</span>
          <span className="font-medium">유튜브 업로드</span>
        </button>

        <button className="flex items-center w-full p-3 rounded-lg hover:bg-slate-800 transition-colors">
          <span className="mr-3">⚙️</span>
          <span className="font-medium">설정</span>
        </button>
      </nav>

      <div className="p-4 border-t border-slate-700 text-center text-xs text-slate-400">
        v1.0.0 Alpha
      </div>
    </aside>
  )
}

export default LeftBar