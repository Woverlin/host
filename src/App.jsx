import { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'

// Sử dụng React.lazy để Code Splitting & có thể bắt được Loading State khi pull từ Server khác về
const RemoteHeader = lazy(() => import('remote2/Header'))
const RemotePage1 = lazy(() => import('remote1/Page1'))
const RemotePage2 = lazy(() => import('remote2/Page2'))
import './App.css'

function App() {
  return (
    <Router>
      <div className="App" style={{ fontFamily: 'Arial, sans-serif' }}>
        <Suspense fallback={
          <div style={{ padding: '20px', textAlign: 'center', backgroundColor: '#282c34', color: 'white' }}>
            Đang tải Header từ Remote2... ⏳
          </div>
        }>
          <RemoteHeader title="Host Application (Micro-Frontend)" />
        </Suspense>
        
        <nav style={{ padding: '15px 20px', backgroundColor: '#ecf0f1', display: 'flex', gap: '20px' }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#2c3e50', fontWeight: 'bold' }}>Trang Chủ (Host)</Link>
          <Link to="/page1" style={{ textDecoration: 'none', color: '#2980b9', fontWeight: 'bold' }}>Page 1 (Từ Remote 1)</Link>
          <Link to="/page2" style={{ textDecoration: 'none', color: '#27ae60', fontWeight: 'bold' }}>Page 2 (Từ Remote 2)</Link>
        </nav>

        <main style={{ minHeight: '80vh' }}>
          <Suspense fallback={
            <div style={{ padding: '80px', textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#3498db' }}>
                Đang tải nội dung trang (Micro-Frontend)... ⏳
              </div>
              <p style={{ color: '#7f8c8d' }}>Đang kéo source từ server remote độc lập...</p>
            </div>
          }>
            <Routes>
              <Route path="/" element={
                <div style={{ padding: '40px', textAlign: 'center' }}>
                  <h2>Welcome to the Host Application</h2>
                  <p style={{ color: '#555' }}>
                    Hãy click vào menu điều hướng phía trên để xem các Micro-Frontend Pages.
                  </p>
                </div>
              } />
              <Route path="/page1" element={<RemotePage1 />} />
              <Route path="/page2" element={<RemotePage2 />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </Router>
  )
}

export default App
