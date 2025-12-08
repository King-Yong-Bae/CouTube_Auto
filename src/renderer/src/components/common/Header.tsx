import React from 'react'

const Header = (): React.JSX.Element => {
  return (
    <header className="bg-white shadow-sm p-4 border-b border-gray-200 flex items-center justify-between">
      <div className="text-lg font-semibold text-gray-800">자동화 도구</div>
      <div className="flex items-center space-x-3">
        <button className="text-sm px-3 py-1 rounded bg-gray-100 hover:bg-gray-200">계정</button>
        <button className="text-sm px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700">실행</button>
      </div>
    </header>
  )
}

export default Header