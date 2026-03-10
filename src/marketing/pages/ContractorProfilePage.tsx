import { useState } from 'react'
import { orders, testimonials } from '@/data'
import { cn } from '@/lib/cn'
import { Button, Card, Badge, Input } from '@/components/ui'
import { Textarea } from '@/components/ui'
import {
  Star,
  MapPin,
  Briefcase,
  Clock,
  ShieldCheck,
  Send,
  Camera,
} from 'lucide-react'

// Mock contractor profile data
const contractor = {
  name: 'Rodriguez Contracting',
  slug: 'rodriguez-contracting',
  city: 'Austin, TX',
  specialties: [
    'Kitchen Remodel',
    'Bathroom Renovation',
    'Deck Build',
    'Tile Installation',
    'Drywall Repair',
    'Office Renovation',
  ],
  stats: {
    jobsCompleted: 284,
    yearsActive: 8,
    rating: 4.9,
  },
  services: [
    'Kitchen Remodel',
    'Bathroom Renovation',
    'Deck Build',
    'Tile Installation',
    'Drywall Repair',
    'Painting',
    'Office Renovation',
    'Basement Finishing',
  ],
}

// Get completed orders for the gallery
const completedOrders = orders.filter(
  (o) => o.status === 'completed' || o.status === 'closing'
)

// Collect before/after photos from all orders for gallery
const galleryPhotos = orders.flatMap((o) =>
  o.photos
    .filter((p) => p.category === 'before' || p.category === 'after')
    .map((p) => ({
      ...p,
      jobName: o.jobName,
    }))
)

// Use first few testimonials as contractor reviews
const reviews = testimonials.slice(0, 4)

export default function ContractorProfilePage() {
  const [showQuoteForm, setShowQuoteForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    description: '',
  })

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy to-primary-700 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center sm:flex-row sm:text-left sm:gap-8">
            {/* Logo Area */}
            <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-card bg-white text-2xl font-bold text-primary-500 shadow-lg sm:mb-0">
              RC
            </div>

            <div>
              <h1 className="font-display text-3xl font-bold text-white lg:text-4xl">
                {contractor.name}
              </h1>
              <div className="mt-2 flex items-center justify-center gap-2 sm:justify-start">
                <MapPin size={16} className="text-white/60" />
                <span className="text-white/80">{contractor.city}</span>
              </div>
              <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                {contractor.specialties.slice(0, 4).map((spec) => (
                  <span
                    key={spec}
                    className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 divide-x divide-border py-6">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1.5">
                <Briefcase size={18} className="text-primary-500" />
                <span className="text-2xl font-bold text-navy">
                  {contractor.stats.jobsCompleted}
                </span>
              </div>
              <p className="mt-1 text-xs text-text-secondary">
                Jobs Completed
              </p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1.5">
                <Clock size={18} className="text-primary-500" />
                <span className="text-2xl font-bold text-navy">
                  {contractor.stats.yearsActive}
                </span>
              </div>
              <p className="mt-1 text-xs text-text-secondary">Years Active</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1.5">
                <Star
                  size={18}
                  className="fill-warning text-warning"
                />
                <span className="text-2xl font-bold text-navy">
                  {contractor.stats.rating}
                </span>
              </div>
              <p className="mt-1 text-xs text-text-secondary">Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center gap-2">
            <Camera size={20} className="text-primary-500" />
            <h2 className="font-display text-2xl font-bold text-navy">
              Our Work
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {galleryPhotos.slice(0, 12).map((photo) => (
              <div
                key={photo.id}
                className="group relative overflow-hidden rounded-card bg-gray-100"
              >
                <img
                  src={photo.url}
                  alt={photo.caption || 'Project photo'}
                  className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                  <p className="text-xs font-medium text-white">
                    {photo.jobName}
                  </p>
                  <Badge
                    variant={
                      photo.category === 'after' ? 'success' : 'default'
                    }
                    size="sm"
                    className="mt-1"
                  >
                    {photo.category === 'before' ? 'Before' : 'After'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-ice py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 font-display text-2xl font-bold text-navy">
            Services
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {contractor.services.map((service) => (
              <Card
                key={service}
                variant="bordered"
                padding="md"
                className="flex items-center gap-3"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-50">
                  <Briefcase size={14} className="text-primary-500" />
                </div>
                <span className="text-sm font-medium text-text-primary">
                  {service}
                </span>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 font-display text-2xl font-bold text-navy">
            Client Reviews
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {reviews.map((review) => (
              <Card key={review.id} variant="bordered" padding="lg">
                <div className="space-y-3">
                  {/* Stars */}
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={cn(
                          i < review.rating
                            ? 'fill-warning text-warning'
                            : 'text-gray-200'
                        )}
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-sm leading-relaxed text-text-secondary">
                    &ldquo;{review.quote}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-2">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold text-text-primary">
                        {review.name}
                      </p>
                      <p className="text-xs text-text-secondary">
                        {review.company} &middot; {review.city}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Lead Capture */}
      <section className="bg-ice py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            {!showQuoteForm ? (
              <div className="space-y-6">
                <h2 className="font-display text-2xl font-bold text-navy">
                  Ready to start your project?
                </h2>
                <p className="text-text-secondary">
                  Get a free estimate from {contractor.name}. We typically
                  respond within 24 hours.
                </p>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => setShowQuoteForm(true)}
                >
                  Request a Quote
                </Button>
              </div>
            ) : (
              <Card variant="bordered" padding="lg" className="text-left">
                <h3 className="mb-6 font-display text-lg font-semibold text-navy">
                  Request a Quote
                </h3>
                <form
                  className="space-y-4"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <Input
                    label="Name"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="you@email.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  <Input
                    label="Phone"
                    name="phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                  <Textarea
                    label="Job Description"
                    name="description"
                    placeholder="Describe your project (type of work, approximate size, timeline, etc.)"
                    value={formData.description}
                    onChange={handleInputChange}
                  />
                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <Button variant="primary" icon={Send} type="submit">
                      Submit Request
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => setShowQuoteForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Verified Badge Strip */}
      <section className="border-t border-border bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-success-light px-4 py-2">
            <ShieldCheck size={18} className="text-success" />
            <span className="text-sm font-semibold text-success">
              Proofly Verified Contractor
            </span>
          </div>
          <p className="mt-2 text-xs text-text-secondary">
            This contractor uses Proofly for job documentation, digital
            contracts, and transparent client communication.
          </p>
        </div>
      </section>
    </div>
  )
}
