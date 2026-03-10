import { cn } from '@/lib/cn'
import { getInitials } from '@/lib/formatters'
import { rankColors, type Rank } from '@/design-system/tokens'

interface InstallerAvatarProps {
  name: string
  avatar?: string
  rank: Rank
  size?: 'sm' | 'md' | 'lg'
  status?: 'available' | 'on-job' | 'offline'
  showRank?: boolean
  className?: string
}

const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-base',
}

const statusDotClasses = {
  available: 'bg-success',
  'on-job': 'bg-accent',
  offline: 'bg-gray-300',
}

const statusDotSizes = {
  sm: 'w-2 h-2',
  md: 'w-2.5 h-2.5',
  lg: 'w-3 h-3',
}

export default function InstallerAvatar({
  name,
  avatar,
  rank,
  size = 'md',
  status,
  showRank = false,
  className,
}: InstallerAvatarProps) {
  const rankStyle = rankColors[rank]

  return (
    <div className={cn('relative inline-flex', className)}>
      {avatar ? (
        <img
          src={avatar}
          alt={name}
          className={cn('rounded-full object-cover', sizeClasses[size])}
        />
      ) : (
        <div
          className={cn(
            'rounded-full flex items-center justify-center font-medium',
            sizeClasses[size],
            rankStyle.bg,
            rankStyle.text
          )}
        >
          {getInitials(name)}
        </div>
      )}

      {status && (
        <span
          className={cn(
            'absolute -bottom-0.5 -right-0.5 rounded-full ring-2 ring-white',
            statusDotClasses[status],
            statusDotSizes[size]
          )}
        />
      )}

      {showRank && (
        <span
          className={cn(
            'absolute -top-1 -right-1 text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center ring-2 ring-white',
            rankStyle.bg,
            rankStyle.text
          )}
        >
          {rank}
        </span>
      )}
    </div>
  )
}
