import React, { useState } from 'react'
import Header from './components/common/Header'
import LeftBar from './components/common/Leftbar'
import Dashboard from './pages/Dashboard'
import ProductSearch from './pages/ProductSearch'
import YoutubeUpload from './pages/YoutubeUpload'
import Settings from './pages/Settings'
import { TmenuItem } from './types/base.type'

function App(): React.JSX.Element {
  const menuList: TmenuItem[] = [
    { name: '대시보드', icon: '🏠', uri: 'dashboard', component: Dashboard },
    { name: '상품 검색', icon: '🔎', uri: 'product-search', component: ProductSearch },
    { name: '유튜브 업로드', icon: '🎬', uri: 'youtube-upload', component: YoutubeUpload },
    { name: '설정', icon: '⚙️', uri: 'settings', component: Settings },
  ]

  const [activePage, setActivePage] = useState<string>(menuList[0].uri)
  const ActivePage = menuList.find((menu) => menu.uri === activePage)?.component ?? Dashboard

  return (
    <div className="flex h-screen bg-gray-100">
      <LeftBar
        menuList={menuList}
        activePage={activePage}
        onMenuClick={setActivePage}
      />

      <div className="flex-1 flex flex-col">
        <Header />

        <main className="flex-1 p-8 overflow-auto">
          <ActivePage />
        </main>
      </div>
    </div>
  )
}

export default App
