import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Portal from './pages/Portal'
import Products from './pages/Products'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-green-50 via-emerald-50 to-green-100 text-gray-800">
        {/* ===== HEADER ===== */}
        <header className="bg-green-700 text-white shadow-md sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center py-4 px-6">
            <a href="">

            <div className="text-2xl font-bold tracking-wide hover:text-yellow-300 transition-colors duration-300">
              शेतकरी बहुउद्देशीय कृषी विकास संस्था
            </div>
            </a>

            <nav className="flex space-x-6 text-lg">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `hover:text-yellow-200 transition-colors ${
                    isActive ? 'text-yellow-300 font-semibold border-b-2 border-yellow-300' : ''
                  }`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `hover:text-yellow-200 transition-colors ${
                    isActive ? 'text-yellow-300 font-semibold border-b-2 border-yellow-300' : ''
                  }`
                }
              >
                Products
              </NavLink>
              <NavLink
                to="/portal"
                className={({ isActive }) =>
                  `hover:text-yellow-200 transition-colors ${
                    isActive ? 'text-yellow-300 font-semibold border-b-2 border-yellow-300' : ''
                  }`
                }
              >
                पोर्टल
              </NavLink>
            </nav>
          </div>
        </header>

        {/* ===== CONTENT ===== */}
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white/80 shadow-xl rounded-2xl p-6 backdrop-blur-md border border-green-100">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/portal" element={<Portal />} />
            </Routes>
          </div>
        </main>

        {/* ===== FOOTER ===== */}
        <footer className="bg-green-800 text-white mt-10">
          <div className="container mx-auto py-6 px-4 text-center">
            <p className="text-sm">
              © {new Date().getFullYear()} <span className="font-semibold">शेतकरी बहुउद्देशीय संस्था</span> — सर्व हक्क राखीव
            </p>
            <p className="text-xs text-green-200 mt-1">
              विकसित केलेले: <span className="font-medium">eVisionTech टीम</span>
            </p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
