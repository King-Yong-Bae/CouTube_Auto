import Header from "./components/Header";
import LeftBar from "./components/Leftbar";

function App(): React.JSX.Element {

  const menuList = [
    { name: '대시보드', icon: '🏠', uri: '', component: '' },
    { name: '상품 검색', icon: '🔎', uri: '' },
    { name: '유튜브 업로드', icon: '🎬', uri: '' },
    { name: '설정', icon: '⚙️', uri: '' },
  ];


  const handleGoCoupang = async () => {
    await window.electron.ipcRenderer.invoke('go-coupang');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <LeftBar />

      <div className="flex-1 flex flex-col">
        <Header />

        <main className="flex-1 p-8 overflow-auto">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4">쿠팡 파트너스</h3>
            <button
              onClick={handleGoCoupang}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition"
            >
              Coupang 이동
            </button>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
