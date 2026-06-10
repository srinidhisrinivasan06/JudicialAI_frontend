import React from 'react'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { 
  Scale, 
  LayoutDashboard, 
  FileSearch, 
  Layers, 
  FileText, 
  BarChart3, 
  LogOut, 
  User, 
  ShieldAlert
} from 'lucide-react'

// Page components
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AnalyzeCase from './pages/AnalyzeCase'
import SimilarCases from './pages/SimilarCases'
import Recommendations from './pages/Recommendations'
import Analytics from './pages/Analytics'

function Sidebar() {
  const location = useLocation()
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/analyze', label: 'Analyze Case', icon: FileSearch },
    { path: '/cases', label: 'Similar Cases', icon: Layers },
    { path: '/recommendations', label: 'Recommendations', icon: FileText },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  ]

  return (
    <div className="w-64 bg-[#0d1321] border-r border-[#1e293b] flex flex-col justify-between h-screen sticky top-0">
      <div>
        {/* Brand Logo */}
        <div className="p-6 border-b border-[#1e293b] flex items-center space-x-3">
          <Scale className="h-8 w-8 text-[#d4af37]" />
          <span className="text-xl font-bold tracking-tight text-white font-serif">JusticeLens</span>
        </div>

        {/* Nav list */}
        <nav className="mt-6 px-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-amber-500/10 text-amber-400 border-l-2 border-[#d4af37]'
                    : 'text-gray-400 hover:bg-gray-800/40 hover:text-white'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Advisory warnings and user logouts */}
      <div className="p-4 border-t border-[#1e293b] space-y-4">
        <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-lg text-xs text-red-400 leading-relaxed">
          <div className="flex items-center space-x-1.5 mb-1 font-semibold">
            <ShieldAlert className="h-4 w-4 shrink-0 text-red-500" />
            <span>Advisory Mode Only</span>
          </div>
          AI suggestions are for advisory support. Final authority remains with the Judge.
        </div>
        
        <Link
          to="/login"
          className="flex items-center space-x-3 px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
        >
          <LogOut className="h-5 w-5" />
          <span>Sign Out</span>
        </Link>
      </div>
    </div>
  )
}

function Header() {
  return (
    <header className="h-16 border-b border-[#1e293b] bg-[#0b0f19]/80 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center space-x-2">
        <span className="text-sm font-medium text-gray-400">District Judicial Court 04</span>
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="text-right">
          <p className="text-sm font-medium text-white">Hon. Justice A. Carter</p>
          <p className="text-xs text-gray-500 font-medium">Presiding Judge</p>
        </div>
        <div className="h-10 w-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-[#d4af37]">
          <User className="h-5 w-5" />
        </div>
      </div>
    </header>
  )
}

function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  const isLoginPage = location.pathname === '/login'

  if (isLoginPage) {
    return <>{children}</>
  }

  return (
    <div className="flex bg-[#0b0f19] min-h-screen text-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="p-8 flex-1 overflow-y-auto bg-[#0b0f19]">
          {children}
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Dashboard />} />
          <Route path="/analyze" element={<AnalyzeCase />} />
          <Route path="/cases" element={<SimilarCases />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
