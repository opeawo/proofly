import { useState } from 'react'
import { cn } from '@/lib/cn'
import { X, ChevronLeft, ChevronRight, Flag } from 'lucide-react'
import { formatDateTime } from '@/lib/formatters'

interface PhotoItem {
  id: string
  url: string
  thumbnail: string
  category: 'before' | 'during' | 'after'
  uploadedBy: string
  uploadedAt: string
  caption?: string
  flagged: boolean
}

interface PhotoGridProps {
  photos: PhotoItem[]
  columns?: 2 | 3 | 4
  className?: string
}

const categoryColors = {
  before: 'bg-primary-50 text-primary-500',
  during: 'bg-warning-light text-warning',
  after: 'bg-success-light text-success',
}

export default function PhotoGrid({ photos, columns = 3, className }: PhotoGridProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const colClass = {
    2: 'grid-cols-2',
    3: 'grid-cols-2 md:grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
  }

  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] : null

  return (
    <>
      <div className={cn('grid gap-3', colClass[columns], className)}>
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            onClick={() => setSelectedIndex(index)}
            className="relative group rounded-card overflow-hidden cursor-pointer border border-border hover:shadow-elevation-1 transition-shadow"
          >
            <div className="aspect-[4/3]">
              <img
                src={photo.thumbnail}
                alt={photo.caption || `${photo.category} photo`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <span
              className={cn(
                'absolute top-2 left-2 text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded',
                categoryColors[photo.category]
              )}
            >
              {photo.category}
            </span>
            {photo.flagged && (
              <span className="absolute top-2 right-2 bg-error text-white p-1 rounded-full">
                <Flag size={10} />
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedPhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2"
            onClick={() => setSelectedIndex(null)}
          >
            <X size={24} />
          </button>

          {selectedIndex > 0 && (
            <button
              className="absolute left-4 text-white/80 hover:text-white p-2"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedIndex(selectedIndex - 1)
              }}
            >
              <ChevronLeft size={32} />
            </button>
          )}

          {selectedIndex < photos.length - 1 && (
            <button
              className="absolute right-4 text-white/80 hover:text-white p-2"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedIndex(selectedIndex + 1)
              }}
            >
              <ChevronRight size={32} />
            </button>
          )}

          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedPhoto.url}
              alt={selectedPhoto.caption || ''}
              className="max-w-full max-h-[75vh] object-contain rounded-lg"
            />
            <div className="mt-3 text-center">
              <span
                className={cn(
                  'text-xs font-semibold uppercase px-2 py-0.5 rounded',
                  categoryColors[selectedPhoto.category]
                )}
              >
                {selectedPhoto.category}
              </span>
              {selectedPhoto.caption && (
                <p className="text-white text-sm mt-2">{selectedPhoto.caption}</p>
              )}
              <p className="text-white/60 text-xs mt-1">
                {selectedPhoto.uploadedBy} &middot; {formatDateTime(selectedPhoto.uploadedAt)}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
