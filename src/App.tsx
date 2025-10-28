import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import './App.css'
import Page1 from './pages/Page1'
import Page2 from './pages/Page2'
import Page3 from './pages/Page3'

function IndexRedirect() {
  const location = useLocation()
  return (
    <Navigate
      to={{ pathname: '/page1', search: location.search, hash: location.hash }}
      replace
    />
  )
}

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<IndexRedirect />} />
        <Route path="/page1" element={<Page1 />} />
        <Route path="/page2" element={<Page2 />} />
        <Route path="/page3" element={<Page3 />} />
      </Routes>
    </div>
  )
}

export default App
