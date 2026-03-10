import React from 'react'
import { cn } from '@/lib/cn'

type ToggleSize = 'sm' | 'md'

interface ToggleProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
  size?: ToggleSize
  disabled?: boolean
  className?: string
}

const trackStyles: Record<ToggleSize, string> = {
  sm: 'h-5 w-8',
  md: 'h-6 w-10',
}

const thumbStyles: Record<ToggleSize, string> = {
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
}

const thumbTranslate: Record<ToggleSize, string> = {
  sm: 'translate-x-3.5',
  md: 'translate-x-4.5',
}

function Toggle({
  checked,
  onChange,
  label,
  size = 'md',
  disabled = false,
  className,
}: ToggleProps) {
  const handleClick = () => {
    if (!disabled) {
      onChange(!checked)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      handleClick()
    }
  }

  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={cn(
          'relative inline-flex shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/20',
          'disabled:cursor-not-allowed disabled:opacity-50',
          trackStyles[size],
          checked ? 'bg-primary-500' : 'bg-gray-200'
        )}
      >
        <span
          className={cn(
            'pointer-events-none inline-block transform rounded-full bg-white shadow-sm transition-transform duration-200 ease-in-out',
            'mt-[3px] ml-[3px]',
            thumbStyles[size],
            checked ? thumbTranslate[size] : 'translate-x-0'
          )}
        />
      </button>
      {label && (
        <span
          className={cn(
            'text-sm text-text-primary',
            disabled && 'opacity-50'
          )}
        >
          {label}
        </span>
      )}
    </div>
  )
}

export { Toggle }
export type { ToggleProps }
