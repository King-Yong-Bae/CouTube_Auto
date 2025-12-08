import React from 'react'

const Dashboard = (): React.JSX.Element => {
  const handleGoCoupang = async () => {
    await window.electron.ipcRenderer.invoke('go-coupang')
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">쿠팡 파트너스</h3>
      <button
        onClick={handleGoCoupang}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition"
      >
        Coupang 이동
      </button>
    </div>
  )
}

export default Dashboard
