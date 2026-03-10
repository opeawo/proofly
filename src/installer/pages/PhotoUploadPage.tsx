import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera, Video, ImagePlus, Check } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Button, Input, ProgressBar } from '@/components/ui'
import type { PhotoCategory } from '@/data'

type Step = 1 | 2 | 3

const mockThumbnails = [
  'https://picsum.photos/seed/upload-1/400/400',
  'https://picsum.photos/seed/upload-2/400/400',
  'https://picsum.photos/seed/upload-3/400/400',
]

export default function PhotoUploadPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>(1)
  const [selectedTag, setSelectedTag] = useState<PhotoCategory>('during')
  const [notes, setNotes] = useState('')
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  const handleSelectOption = () => {
    setStep(2)
  }

  const handleUpload = () => {
    setUploading(true)
    setUploadProgress(0)

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setUploading(false)
          setStep(3)
          return 100
        }
        return prev + 20
      })
    }, 300)
  }

  const handleDone = () => {
    navigate('/crew')
  }

  const handleUploadMore = () => {
    setStep(1)
    setNotes('')
    setSelectedTag('during')
    setUploadProgress(0)
  }

  const tags: { label: string; value: PhotoCategory }[] = [
    { label: 'Before', value: 'before' },
    { label: 'During', value: 'during' },
    { label: 'After', value: 'after' },
  ]

  return (
    <div className="p-4 space-y-4">
      {/* Step 1 — Action Sheet */}
      {step === 1 && (
        <>
          <h1 className="font-display text-lg text-navy font-semibold">
            Rodriguez Kitchen
          </h1>

          <div className="space-y-3">
            <button
              onClick={handleSelectOption}
              className="w-full bg-white border border-border rounded-xl p-4 flex items-center gap-4 active:bg-gray-50 transition-colors"
            >
              <div className="w-11 h-11 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0">
                <Camera size={22} className="text-primary-500" />
              </div>
              <span className="text-base font-semibold text-text-primary">Take Photo</span>
            </button>

            <button
              onClick={handleSelectOption}
              className="w-full bg-white border border-border rounded-xl p-4 flex items-center gap-4 active:bg-gray-50 transition-colors"
            >
              <div className="w-11 h-11 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0">
                <Video size={22} className="text-primary-500" />
              </div>
              <span className="text-base font-semibold text-text-primary">Take Video</span>
            </button>

            <button
              onClick={handleSelectOption}
              className="w-full bg-white border border-border rounded-xl p-4 flex items-center gap-4 active:bg-gray-50 transition-colors"
            >
              <div className="w-11 h-11 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0">
                <ImagePlus size={22} className="text-primary-500" />
              </div>
              <span className="text-base font-semibold text-text-primary">
                Choose from Gallery
              </span>
            </button>
          </div>

          <div className="text-center pt-2">
            <button
              onClick={handleDone}
              className="text-sm text-text-secondary font-medium"
            >
              Cancel
            </button>
          </div>
        </>
      )}

      {/* Step 2 — Preview + Confirm */}
      {step === 2 && (
        <>
          <h2 className="font-display text-lg text-navy font-semibold">
            3 Photos Selected
          </h2>

          {/* Photo grid */}
          <div className="grid grid-cols-3 gap-2">
            {mockThumbnails.map((src, idx) => (
              <div key={idx} className="relative aspect-square rounded-lg overflow-hidden">
                <img
                  src={src}
                  alt={`Selected photo ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 px-1.5 py-0.5">
                  <span className="text-[10px] text-white">
                    {idx === 0 ? '2:31pm' : idx === 1 ? '2:32pm' : '2:33pm'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Tag selector */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-text-primary">Tag</p>
            <div className="flex gap-2">
              {tags.map((tag) => (
                <button
                  key={tag.value}
                  onClick={() => setSelectedTag(tag.value)}
                  className={cn(
                    'px-4 py-2 rounded-full text-sm font-medium transition-colors',
                    selectedTag === tag.value
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 text-text-secondary'
                  )}
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </div>

          {/* Notes field */}
          <Input
            placeholder="Add a note..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          {/* Upload progress */}
          {uploading && (
            <div className="space-y-2">
              <ProgressBar value={uploadProgress} color="primary" size="md" />
              <p className="text-xs text-text-secondary text-center">
                Uploading... {uploadProgress}%
              </p>
            </div>
          )}

          {/* Upload button */}
          <Button
            fullWidth
            size="lg"
            onClick={handleUpload}
            loading={uploading}
          >
            Upload 3 Photos
          </Button>
        </>
      )}

      {/* Step 3 — Success */}
      {step === 3 && (
        <div className="flex flex-col items-center pt-8 space-y-6">
          {/* Animated checkmark */}
          <div className="w-20 h-20 rounded-full bg-success flex items-center justify-center animate-[scale-in_0.3s_ease-out]">
            <Check size={40} className="text-white" strokeWidth={3} />
          </div>

          <div className="text-center space-y-1">
            <p className="text-lg font-semibold text-navy">
              3 photos uploaded to Rodriguez Kitchen
            </p>
            <p className="text-sm text-text-secondary">
              March 10, 2026 &middot; 2:34pm
            </p>
          </div>

          <div className="w-full space-y-3 pt-4">
            <Button
              variant="secondary"
              fullWidth
              size="lg"
              onClick={handleUploadMore}
            >
              Upload More
            </Button>
            <Button fullWidth size="lg" onClick={handleDone}>
              Done
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
