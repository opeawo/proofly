import { cn } from '@/lib/cn'
import { formatTime } from '@/lib/formatters'
import { Flag, Check } from 'lucide-react'

interface PhotoUploadCardProps {
  thumbnail: string
  category: 'before' | 'during' | 'after'
  uploadedAt: string
  uploadedBy?: string
  caption?: string
  flagged?: boolean
  onClick?: () => void
  className?: string
}

const categoryColors = {
  before: 'bg-primary-50 text-primary-500',
  during: 'bg-warning-light text-warning',
  after: 'bg-success-light text-success',
}

export default function PhotoUploadCard({
  thumbnail,
  category,
  uploadedAt,
  uploadedBy,
  caption,
  flagged,
  onClick,
  className,
}: PhotoUploadCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'group relative rounded-card overflow-hidden bg-white border border-border',
        onClick && 'cursor-pointer hover:shadow-elevation-1 transition-shadow',
        className
      )}
    >
      <div className="relative aspect-[4/3]">
        <img
          src={thumbnail}
          alt={caption || `${category} photo`}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {/* Category tag */}
        <span
          className={cn(
            'absolute top-2 left-2 text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded',
            categoryColors[category]
          )}
        >
          {category}
        </span>

        {/* Timestamp overlay */}
        <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded">
          {formatTime(uploadedAt)}
        </span>

        {/* Flag indicator */}
        {flagged && (
          <span className="absolute top-2 right-2 bg-error text-white p-1 rounded-full">
            <Flag size={10} />
          </span>
        )}
      </div>

      {(uploadedBy || caption) && (
        <div className="p-2">
          {caption && <p className="text-xs text-text-primary truncate">{caption}</p>}
          {uploadedBy && <p className="text-[10px] text-text-secondary mt-0.5">by {uploadedBy}</p>}
        </div>
      )}
    </div>
  )
}
