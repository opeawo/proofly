import { useState, useMemo } from 'react'
import {
  Download,
  Sparkles,
  Grid3X3,
  Columns2,
  RectangleHorizontal,
  Square,
  Check,
  Image,
} from 'lucide-react'
import { cn } from '@/lib/cn'
import { orders, photos } from '@/data'
import type { PhotoWithContext } from '@/data/photos'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'

const TEMPLATES = [
  { id: 'clean-split', name: 'Clean Split', icon: Columns2 },
  { id: 'side-by-side', name: 'Side by Side', icon: RectangleHorizontal },
  { id: 'before-after-grid', name: 'Before & After Grid', icon: Grid3X3 },
  { id: 'single-focus', name: 'Single Focus', icon: Square },
]

const FORMATS = [
  { id: 'square', label: 'Square', ratio: '1:1' },
  { id: 'vertical', label: 'Vertical', ratio: '4:5' },
  { id: 'horizontal', label: 'Horizontal', ratio: '16:9' },
]

const SAMPLE_CAPTIONS = [
  'Another incredible transformation by our team! Swipe to see the before and after. Quality craftsmanship, every time.',
  'From old to bold! Our crew knocked this one out of the park. Contact us for your free estimate!',
  'The results speak for themselves. Professional installation, stunning results. #HomeImprovement #Renovation',
]

export default function SocialPage() {
  const [selectedOrderId, setSelectedOrderId] = useState(orders[0]?.id || '')
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>([])
  const [photoTags, setPhotoTags] = useState<Record<string, 'before' | 'after'>>({})
  const [selectedTemplate, setSelectedTemplate] = useState('clean-split')
  const [selectedFormat, setSelectedFormat] = useState('square')
  const [caption, setCaption] = useState('')

  const orderOptions = useMemo(
    () =>
      orders.map((o) => ({
        value: o.id,
        label: o.jobName,
      })),
    []
  )

  const orderPhotos = useMemo(
    () => photos.filter((p) => p.orderId === selectedOrderId),
    [selectedOrderId]
  )

  const togglePhoto = (photoId: string) => {
    setSelectedPhotos((prev) =>
      prev.includes(photoId)
        ? prev.filter((id) => id !== photoId)
        : [...prev, photoId]
    )
  }

  const toggleTag = (photoId: string, tag: 'before' | 'after') => {
    setPhotoTags((prev) => ({
      ...prev,
      [photoId]: prev[photoId] === tag ? undefined! : tag,
    }))
  }

  const generateCaption = () => {
    const randomCaption =
      SAMPLE_CAPTIONS[Math.floor(Math.random() * SAMPLE_CAPTIONS.length)]
    setCaption(randomCaption)
  }

  const selectedPhotoData = useMemo(
    () => photos.filter((p) => selectedPhotos.includes(p.id)),
    [selectedPhotos]
  )

  const formatAspectRatio = () => {
    switch (selectedFormat) {
      case 'square':
        return 'aspect-square'
      case 'vertical':
        return 'aspect-[4/5]'
      case 'horizontal':
        return 'aspect-video'
      default:
        return 'aspect-square'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <h1 className="font-display text-2xl font-semibold text-navy">
        Social Content
      </h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left Panel: Builder */}
        <div className="space-y-6">
          {/* Job Selector */}
          <Card variant="bordered" padding="md">
            <Select
              label="Select Job"
              options={orderOptions}
              value={selectedOrderId}
              onChange={(e) => {
                setSelectedOrderId(e.target.value)
                setSelectedPhotos([])
                setPhotoTags({})
              }}
            />
          </Card>

          {/* Photo Picker */}
          <Card variant="bordered" padding="md">
            <h3 className="mb-3 text-sm font-semibold text-text-primary">
              Select Photos ({selectedPhotos.length} selected)
            </h3>
            {orderPhotos.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-text-secondary">
                <Image size={32} className="mb-2" />
                <p className="text-sm">No photos for this job yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {orderPhotos.map((photo) => {
                  const isSelected = selectedPhotos.includes(photo.id)
                  const tag = photoTags[photo.id]
                  return (
                    <div key={photo.id} className="relative">
                      <button
                        onClick={() => togglePhoto(photo.id)}
                        className={cn(
                          'relative aspect-square w-full overflow-hidden rounded-lg border-2 transition-all',
                          isSelected
                            ? 'border-primary-500 ring-2 ring-primary-500/20'
                            : 'border-border hover:border-gray-300'
                        )}
                      >
                        <img
                          src={photo.thumbnail}
                          alt={photo.caption || 'Job photo'}
                          className="h-full w-full object-cover"
                        />
                        {isSelected && (
                          <div className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary-500 text-white">
                            <Check size={12} />
                          </div>
                        )}
                      </button>
                      {isSelected && (
                        <div className="mt-1 flex gap-1">
                          <button
                            onClick={() => toggleTag(photo.id, 'before')}
                            className={cn(
                              'flex-1 rounded-full px-1.5 py-0.5 text-[10px] font-medium transition-colors',
                              tag === 'before'
                                ? 'bg-primary-500 text-white'
                                : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                            )}
                          >
                            Before
                          </button>
                          <button
                            onClick={() => toggleTag(photo.id, 'after')}
                            className={cn(
                              'flex-1 rounded-full px-1.5 py-0.5 text-[10px] font-medium transition-colors',
                              tag === 'after'
                                ? 'bg-success text-white'
                                : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                            )}
                          >
                            After
                          </button>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </Card>

          {/* Template Selector */}
          <Card variant="bordered" padding="md">
            <h3 className="mb-3 text-sm font-semibold text-text-primary">
              Template
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {TEMPLATES.map((tmpl) => {
                const Icon = tmpl.icon
                const isActive = selectedTemplate === tmpl.id
                return (
                  <button
                    key={tmpl.id}
                    onClick={() => setSelectedTemplate(tmpl.id)}
                    className={cn(
                      'flex flex-col items-center gap-2 rounded-card border-2 p-4 transition-all',
                      isActive
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-border bg-white hover:border-gray-300'
                    )}
                  >
                    <Icon
                      size={24}
                      className={
                        isActive ? 'text-primary-500' : 'text-text-secondary'
                      }
                    />
                    <span
                      className={cn(
                        'text-xs font-medium',
                        isActive ? 'text-primary-500' : 'text-text-secondary'
                      )}
                    >
                      {tmpl.name}
                    </span>
                  </button>
                )
              })}
            </div>
          </Card>

          {/* Format Toggle */}
          <Card variant="bordered" padding="md">
            <h3 className="mb-3 text-sm font-semibold text-text-primary">
              Format
            </h3>
            <div className="flex gap-2">
              {FORMATS.map((fmt) => (
                <button
                  key={fmt.id}
                  onClick={() => setSelectedFormat(fmt.id)}
                  className={cn(
                    'flex-1 rounded-full px-3 py-2 text-sm font-medium transition-colors',
                    selectedFormat === fmt.id
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                  )}
                >
                  {fmt.label}
                  <span className="ml-1 text-xs opacity-70">({fmt.ratio})</span>
                </button>
              ))}
            </div>
          </Card>

          {/* Generate Caption */}
          <Button
            variant="primary"
            icon={Sparkles}
            fullWidth
            onClick={generateCaption}
          >
            Generate Caption
          </Button>
        </div>

        {/* Right Panel: Preview */}
        <div className="space-y-4">
          <Card variant="elevated" padding="md">
            <h3 className="mb-3 text-sm font-semibold text-text-primary">
              Preview
            </h3>

            {/* Photo preview */}
            <div
              className={cn(
                'relative overflow-hidden rounded-lg bg-gray-100',
                formatAspectRatio()
              )}
            >
              {selectedPhotoData.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-text-secondary">
                  <Image size={48} className="mb-2 opacity-50" />
                  <p className="text-sm">Select photos to preview</p>
                </div>
              ) : selectedPhotoData.length === 1 ? (
                <img
                  src={selectedPhotoData[0].url}
                  alt="Preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="grid h-full w-full grid-cols-2 gap-0.5">
                  {selectedPhotoData.slice(0, 4).map((p, i) => (
                    <div
                      key={p.id}
                      className="relative overflow-hidden"
                    >
                      <img
                        src={p.url}
                        alt={p.caption || `Photo ${i + 1}`}
                        className="h-full w-full object-cover"
                      />
                      {photoTags[p.id] && (
                        <span
                          className={cn(
                            'absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase text-white',
                            photoTags[p.id] === 'before'
                              ? 'bg-primary-500'
                              : 'bg-success'
                          )}
                        >
                          {photoTags[p.id]}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Template and format indicator */}
              <div className="absolute bottom-2 right-2 flex gap-1">
                <Badge variant="default" size="sm" className="bg-black/50 text-white">
                  {TEMPLATES.find((t) => t.id === selectedTemplate)?.name}
                </Badge>
                <Badge variant="default" size="sm" className="bg-black/50 text-white">
                  {FORMATS.find((f) => f.id === selectedFormat)?.ratio}
                </Badge>
              </div>
            </div>

            {/* Caption */}
            <div className="mt-4">
              <Textarea
                label="Caption"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Click 'Generate Caption' or write your own..."
                rows={4}
              />
            </div>

            {/* Download */}
            <Button
              variant="primary"
              icon={Download}
              fullWidth
              className="mt-4"
              disabled={selectedPhotoData.length === 0}
            >
              Download
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
