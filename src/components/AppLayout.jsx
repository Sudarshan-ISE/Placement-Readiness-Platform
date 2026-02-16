import { Outlet, Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Code2, ClipboardCheck, BookOpen, User, Sparkles, History, ClipboardList, Rocket, FileCheck } from 'lucide-react'

export default function AppLayout() {
  const location = useLocation()

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/analyze', label: 'Analyze JD', icon: Sparkles },
    { path: '/history', label: 'History', icon: History },
    { path: '/practice', label: 'Practice', icon: Code2 },
    { path: '/assessments', label: 'Assessments', icon: ClipboardCheck },
    { path: '/resources', label: 'Resources', icon: BookOpen },
    { path: '/profile', label: 'Profile', icon: User },
    { path: '/prp/07-test', label: 'Test Checklist', icon: ClipboardList },
    { path: '/prp/08-ship', label: 'Ship', icon: Rocket },
    { path: '/prp/proof', label: 'Proof', icon: FileCheck }
  ]

  const isActive = (path) => location.pathname === path

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 shadow-sm">
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-primary-600">Placement Prep</h1>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon
                const active = isActive(item.path)
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition duration-200 ${
                        active
                          ? 'bg-primary-100 text-primary-600 font-semibold'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon size={20} />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 shadow-sm">
          <div className="h-16 px-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Placement Prep</h2>
            {/* User Avatar Placeholder */}
            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
              <User className="text-primary-600" size={20} />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
