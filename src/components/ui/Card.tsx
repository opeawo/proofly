import React from 'react'
import { cn } from '@/lib/cn'

type CardVariant = 'flat' | 'elevated' | 'bordered'
type CardPadding = 'none' | 'sm' | 'md' | 'lg'

interface CardProps {
  variant?: CardVariant
  padding?: CardPadding
  className?: string
  children: React.ReactNode
}

const variantStyles: Record<CardVariant, string> = {
  flat: 'bg-white rounded-card',
  elevated: 'bg-white rounded-card shadow-elevation-1',
  bordered: 'bg-white rounded-card border border-border',
}

const paddingStyles: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-3',
  md: 'p-4 lg:p-6',
  lg: 'p-6 lg:p-8',
}

function Card({
  variant = 'elevated',
  padding = 'md',
  className,
  children,
}: CardProps) {
  return (
    <div
      className={cn(
        variantStyles[variant],
        paddingStyles[padding],
        className
      )}
    >
      {children}
    </div>
  )
}

export { Card }
export type { CardProps }
