import { Outlet, NavLink } from 'react-router-dom'
import { Home, Grid3X3, Camera, Clock, User } from 'lucide-react'
import { cn } from '@/lib/cn'

const navItems = [
  { to: '/crew', icon: Home, label: 'Home' },
  { to: '/crew/jobs', icon: Grid3X3, label: 'Jobs' },
  { to: '/crew/photos', icon: Camera, label: 'Photos' },
  { to: '/crew/clock', icon: Clock, label: 'Clock' },
  { to: '/crew/profile', icon: User, label: 'Profile' },
]

export default function InstallerShell() {
  return (
    <div className="min-h-dvh bg-ice flex flex-col max-w-[480px] mx-auto">
      {/* Top Bar */}
      <header className="flex items-center justify-between px-4 py-3 bg-white border-b border-border">
        <span className="font-display text-navy font-semibold text-lg">Proofly</span>
        <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs font-medium">
          MR
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border max-w-[480px] mx-auto z-50">
        <div className="flex items-center justify-around py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/crew'}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors',
                  isActive ? 'text-primary-500' : 'text-text-secondary'
                )
              }
            >
              <Icon size={22} />
              <span className="text-[10px] font-medium">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
