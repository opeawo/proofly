import React from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'

type TabsVariant = 'underline' | 'pill'

interface TabItem {
  label: string
  value: string
  icon?: LucideIcon
  count?: number
}

interface TabsProps {
  items: TabItem[]
  value: string
  onChange: (value: string) => void
  variant?: TabsVariant
  className?: string
}

function Tabs({
  items,
  value,
  onChange,
  variant = 'underline',
  className,
}: TabsProps) {
  return (
    <div
      role="tablist"
      className={cn(
        'flex',
        variant === 'underline' && 'border-b border-border',
        variant === 'pill' && 'gap-1 rounded-button bg-gray-100 p-1',
        className
      )}
    >
      {items.map((item) => {
        const isActive = item.value === value
        const Icon = item.icon

        return (
          <button
            key={item.value}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(item.value)}
            className={cn(
              'inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/20',
              variant === 'underline' && [
                'border-b-2 px-4 py-2.5 -mb-px',
                isActive
                  ? 'border-primary-500 text-primary-500'
                  : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300',
              ],
              variant === 'pill' && [
                'rounded-button px-3 py-1.5',
                isActive
                  ? 'bg-primary-500 text-white shadow-sm'
                  : 'bg-transparent text-text-secondary hover:text-text-primary',
              ]
            )}
          >
            {Icon && <Icon size={16} />}
            {item.label}
            {item.count !== undefined && (
              <span
                className={cn(
                  'inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-xs font-medium',
                  isActive && variant === 'pill'
                    ? 'bg-white/20 text-white'
                    : isActive && variant === 'underline'
                      ? 'bg-primary-50 text-primary-500'
                      : 'bg-gray-200 text-text-secondary'
                )}
              >
                {item.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

export { Tabs }
export type { TabsProps, TabItem }
