import { TmenuItem } from '@renderer/types/base.type';
import React from 'react'

type LeftBarProps = {
  menuList: TmenuItem[];
  activePage: string;
  onMenuClick: (uri: string) => void;
}


const LeftBar = ({menuList, activePage, onMenuClick}: LeftBarProps): React.JSX.Element => {
  return (
    <aside className="w-64 h-screen bg-slate-900 text-white flex flex-col flex-shrink-0">
      <div className="h-16 flex items-center justify-center border-b border-slate-700">
        <h1 className="text-xl font-bold tracking-wider">CouTube Auto</h1>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuList.map((menu) => (
          <button
            key={menu.uri}
            onClick={() => onMenuClick(menu.uri)}
            className={`flex items-center w-full p-3 rounded-lg transition-colors ${
              activePage === menu.uri ? 'bg-slate-700' : 'hover:bg-slate-800'
            }`}
          >
            <span className="mr-3">{menu.icon}</span>
            <span className="font-medium">{menu.name}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700 text-center text-xs text-slate-400">
        v1.0.0 
      </div>
    </aside>
  )
}

export default LeftBar