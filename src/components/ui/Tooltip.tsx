import React from 'react'
import { cn } from '@/lib/cn'

type TooltipSide = 'top' | 'bottom'

interface TooltipProps {
  content: string
  children: React.ReactNode
  side?: TooltipSide
  className?: string
}

const sideStyles: Record<TooltipSide, string> = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
}

function Tooltip({
  content,
  children,
  side = 'top',
  className,
}: TooltipProps) {
  return (
    <div className={cn('group relative inline-flex', className)}>
      {children}
      <div
        role="tooltip"
        className={cn(
          'pointer-events-none absolute z-50 hidden whitespace-nowrap rounded bg-navy px-2 py-1 text-xs text-white opacity-0 shadow-sm transition-opacity group-hover:block group-hover:opacity-100',
          sideStyles[side]
        )}
      >
        {content}
      </div>
    </div>
  )
}

export { Tooltip }
export type { TooltipProps }
