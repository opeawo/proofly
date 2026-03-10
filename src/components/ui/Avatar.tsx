import React from 'react'
import { cn } from '@/lib/cn'
import { getInitials } from '@/lib/formatters'

type AvatarSize = 'sm' | 'md' | 'lg' | 'xl'
type AvatarStatus = 'online' | 'offline' | 'busy'

interface AvatarProps {
  src?: string
  name: string
  size?: AvatarSize
  status?: AvatarStatus
  className?: string
}

const sizeStyles: Record<AvatarSize, string> = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-lg',
}

const statusColors: Record<AvatarStatus, string> = {
  online: 'bg-success',
  offline: 'bg-gray-400',
  busy: 'bg-amber-500',
}

const statusSizes: Record<AvatarSize, string> = {
  sm: 'h-2.5 w-2.5 ring-[1.5px]',
  md: 'h-3 w-3 ring-2',
  lg: 'h-3.5 w-3.5 ring-2',
  xl: 'h-4 w-4 ring-2',
}

/**
 * Generates a deterministic background color based on the name string.
 */
function getAvatarColor(name: string): string {
  const colors = [
    'bg-primary-500',
    'bg-accent',
    'bg-success',
    'bg-warning',
    'bg-error',
    'bg-primary-600',
    'bg-primary-300',
    'bg-amber-600',
  ]
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colors[Math.abs(hash) % colors.length]
}

function Avatar({ src, name, size = 'md', status, className }: AvatarProps) {
  const [imgError, setImgError] = React.useState(false)

  const showImage = src && !imgError
  const initials = getInitials(name)

  return (
    <div className={cn('relative inline-flex shrink-0', className)}>
      {showImage ? (
        <img
          src={src}
          alt={name}
          onError={() => setImgError(true)}
          className={cn(
            'rounded-full object-cover',
            sizeStyles[size]
          )}
        />
      ) : (
        <div
          className={cn(
            'inline-flex items-center justify-center rounded-full font-medium text-white',
            sizeStyles[size],
            getAvatarColor(name)
          )}
          aria-label={name}
        >
          {initials}
        </div>
      )}
      {status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 rounded-full ring-white',
            statusColors[status],
            statusSizes[size]
          )}
        />
      )}
    </div>
  )
}

export { Avatar }
export type { AvatarProps }
