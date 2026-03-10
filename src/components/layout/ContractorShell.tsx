import { useState } from 'react'
import { Outlet, NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Users, ClipboardList, Calendar,
  HardHat, CreditCard, FileText, Share2, BarChart3,
  Settings, Menu, X, Bell, Search, ChevronLeft,
} from 'lucide-react'
import { cn } from '@/lib/cn'

const navItems = [
  { to: '/app', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/app/leads', icon: Users, label: 'Leads' },
  { to: '/app/orders', icon: ClipboardList, label: 'Orders' },
  { to: '/app/schedule', icon: Calendar, label: 'Schedule' },
  { to: '/app/installers', icon: HardHat, label: 'Installers' },
  { to: '/app/payments', icon: CreditCard, label: 'Payments' },
  { to: '/app/documents', icon: FileText, label: 'Documents' },
  { to: '/app/social', icon: Share2, label: 'Social' },
  { to: '/app/performance', icon: BarChart3, label: 'Performance' },
  { to: '/app/settings', icon: Settings, label: 'Settings' },
]

export default function ContractorShell() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-dvh bg-ice flex">
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 h-full bg-navy text-white z-50 flex flex-col transition-all duration-200',
          'lg:relative lg:translate-x-0',
          sidebarOpen ? 'w-60' : 'w-[68px]',
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 h-16 border-b border-white/10">
          {sidebarOpen && (
            <span className="font-display text-xl font-semibold">Proofly</span>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden lg:flex items-center justify-center w-8 h-8 rounded-lg hover:bg-white/10 transition-colors"
          >
            <ChevronLeft size={18} className={cn('transition-transform', !sidebarOpen && 'rotate-180')} />
          </button>
        </div>

        {/* Company Name */}
        {sidebarOpen && (
          <div className="px-4 py-3 border-b border-white/10">
            <p className="text-sm font-medium truncate">Rodriguez Contracting</p>
            <p className="text-xs text-white/60 truncate">Austin, TX</p>
          </div>
        )}

        {/* Nav Items */}
        <nav className="flex-1 py-2 overflow-y-auto">
          {navItems.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 mx-2 px-3 py-2.5 rounded-lg transition-colors text-sm',
                  isActive
                    ? 'bg-white/15 text-white font-medium'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                )
              }
            >
              <Icon size={20} className="shrink-0" />
              {sidebarOpen && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-border flex items-center justify-between px-4 lg:px-6 shrink-0">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-gray-100"
          >
            <Menu size={20} />
          </button>

          <div className="hidden md:flex items-center gap-2 bg-gray-50 rounded-input px-3 py-2 w-80">
            <Search size={16} className="text-text-secondary" />
            <input
              type="text"
              placeholder="Search jobs, clients, installers..."
              className="bg-transparent text-sm outline-none w-full"
            />
          </div>

          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <Bell size={20} className="text-text-secondary" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs font-medium">
                AR
              </div>
              <span className="hidden md:block text-sm font-medium">Aaron R.</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
