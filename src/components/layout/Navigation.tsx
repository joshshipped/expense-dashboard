import { motion } from 'framer-motion'
import type { View } from '@/lib/types'

interface NavigationProps {
  activeView: View
  onNavigate: (view: View) => void
}

const tabs: { view: View; label: string }[] = [
  { view: 'overview', label: 'Overview' },
  { view: 'expenses', label: 'Expenses' },
  { view: 'budget', label: 'Budget' },
]

export const Navigation = ({ activeView, onNavigate }: NavigationProps) => {
  return (
    <nav className="px-8" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-3xl mx-auto flex">
        {tabs.map((tab) => {
          const isActive = activeView === tab.view
          return (
            <button
              key={tab.view}
              onClick={() => onNavigate(tab.view)}
              className="relative px-6 py-4 bg-transparent border-none cursor-pointer text-sm transition-colors"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: isActive ? 500 : 400,
                color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.35)',
                letterSpacing: '0.02em',
              }}
            >
              {tab.label}
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5"
                  style={{ background: '#FB923C', borderRadius: '2px 2px 0 0' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}