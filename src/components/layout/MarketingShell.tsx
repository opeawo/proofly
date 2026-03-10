import { Outlet, Link, NavLink } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function MarketingShell() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-dvh bg-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 h-16">
          <Link to="/" className="font-display text-navy text-xl font-semibold">
            Proofly
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              { to: '/#features', label: 'Features' },
              { to: '/pricing', label: 'Pricing' },
              { to: '/#contractors', label: 'For Contractors' },
            ].map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                {label}
              </Link>
            ))}
            <Link
              to="/app"
              className="text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              Login
            </Link>
            <Link
              to="/app"
              className="bg-primary-500 text-white text-sm font-medium px-5 py-2.5 rounded-button hover:bg-primary-600 transition-colors"
            >
              Start Free
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-white px-4 py-4 space-y-3">
            <Link to="/#features" className="block text-sm text-text-secondary py-2" onClick={() => setMobileMenuOpen(false)}>Features</Link>
            <Link to="/pricing" className="block text-sm text-text-secondary py-2" onClick={() => setMobileMenuOpen(false)}>Pricing</Link>
            <Link to="/app" className="block text-sm text-text-secondary py-2" onClick={() => setMobileMenuOpen(false)}>Login</Link>
            <Link
              to="/app"
              className="block text-center bg-primary-500 text-white text-sm font-medium px-5 py-2.5 rounded-button"
              onClick={() => setMobileMenuOpen(false)}
            >
              Start Free
            </Link>
          </div>
        )}
      </header>

      {/* Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-navy text-white/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between gap-8">
            <div>
              <span className="font-display text-white text-xl font-semibold">Proofly</span>
              <p className="mt-2 text-sm max-w-xs">
                The simple system contractors use to track jobs, prove work, and get paid faster.
              </p>
            </div>
            <div className="flex gap-12">
              <div>
                <h4 className="text-white text-sm font-medium mb-3">Product</h4>
                <div className="space-y-2">
                  <Link to="/#features" className="block text-sm hover:text-white transition-colors">Features</Link>
                  <Link to="/pricing" className="block text-sm hover:text-white transition-colors">Pricing</Link>
                </div>
              </div>
              <div>
                <h4 className="text-white text-sm font-medium mb-3">Company</h4>
                <div className="space-y-2">
                  <Link to="/" className="block text-sm hover:text-white transition-colors">Privacy</Link>
                  <Link to="/" className="block text-sm hover:text-white transition-colors">Terms</Link>
                  <Link to="/" className="block text-sm hover:text-white transition-colors">Contact</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-white/10 text-sm text-center">
            Built for Texas contractors &middot; &copy; {new Date().getFullYear()} Proofly
          </div>
        </div>
      </footer>
    </div>
  )
}
