import { useState } from 'react'
import { pricingPlans, testimonials } from '@/data'
import { formatCurrency } from '@/lib/formatters'
import { cn } from '@/lib/cn'
import { Button, Card, Badge } from '@/components/ui'
import {
  Camera,
  Link2,
  FileCheck,
  Sparkles,
  Smartphone,
  CreditCard,
  Star,
  Check,
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
} from 'lucide-react'

const features = [
  {
    icon: Camera,
    title: 'Photo Documentation',
    description: 'Timestamped, GPS-tagged, automatic',
  },
  {
    icon: Link2,
    title: 'Client Job Links',
    description: 'Shareable, no login, real-time updates',
  },
  {
    icon: FileCheck,
    title: 'Digital Sign-Off',
    description: 'Disputes resolved before they start',
  },
  {
    icon: Sparkles,
    title: 'AI Scope Generator',
    description: 'Material lists in seconds',
  },
  {
    icon: Smartphone,
    title: 'Social Content',
    description: 'Before/after videos auto-generated',
  },
  {
    icon: CreditCard,
    title: 'Built-in Payments',
    description: 'Invoice, collect, done',
  },
]

const steps = [
  { num: 1, title: 'Create a job, add your crew' },
  { num: 2, title: 'Crew uploads photos, client sees progress live' },
  { num: 3, title: 'Client signs, pays, job closed' },
]

export default function HomePage() {
  const [isAnnual, setIsAnnual] = useState(false)

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy to-primary-700 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h1 className="font-display text-4xl font-bold text-white lg:text-5xl">
                Your crew.{' '}
                <span className="text-white/90">Documented.</span>{' '}
                <span className="text-white/90">Paid.</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-white/80">
                Proofly gives contractors a simple system to track jobs, prove
                work, and get paid faster &mdash; no app download required for
                your crew.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  className="bg-white text-primary-500 hover:bg-white/90 active:bg-white/80"
                >
                  Start Free Trial
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-white/10 active:bg-white/20"
                  iconRight={ArrowRight}
                >
                  See How It Works
                </Button>
              </div>
            </div>

            {/* Hero Mockup - Phone Frame */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-[280px]">
                {/* Phone frame */}
                <div className="rounded-[36px] border-[6px] border-gray-800 bg-white p-1 shadow-2xl">
                  {/* Notch */}
                  <div className="mx-auto h-5 w-24 rounded-b-2xl bg-gray-800" />
                  {/* Screen content */}
                  <div className="mt-2 space-y-3 px-3 pb-4">
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] font-bold text-navy">Proofly</p>
                      <p className="text-[8px] text-text-secondary">
                        Rodriguez Contracting
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-xs font-bold text-navy">
                        Kitchen Remodel
                      </p>
                      <div className="mt-1 flex items-center gap-1">
                        <span className="rounded-full bg-accent/10 px-1.5 py-0.5 text-[7px] font-medium text-accent">
                          In Progress
                        </span>
                        <span className="text-[8px] text-text-secondary">
                          65%
                        </span>
                      </div>
                      <div className="mt-1 h-1 w-full rounded-full bg-gray-100">
                        <div className="h-1 w-[65%] rounded-full bg-primary-500" />
                      </div>
                    </div>
                    {/* Mini photo grid */}
                    <div className="grid grid-cols-3 gap-1">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="aspect-square rounded bg-gradient-to-br from-gray-200 to-gray-300"
                        />
                      ))}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1">
                        <CheckCircle2 size={8} className="text-success" />
                        <p className="text-[7px] text-text-secondary">
                          Cabinets installed
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={8} className="text-warning" />
                        <p className="text-[7px] text-text-secondary">
                          Countertops in progress
                        </p>
                      </div>
                    </div>
                    <div className="rounded-button bg-primary-500 py-1.5 text-center text-[9px] font-medium text-white">
                      Pay Invoice - $5,700
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-sky py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <p className="text-sm text-text-secondary">
              Trusted by contractors across Texas
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm font-semibold text-text-primary">
              <span>2,400+ jobs documented</span>
              <span className="hidden h-4 w-px bg-border sm:block" />
              <span>$1.2M+ collected</span>
              <span className="hidden h-4 w-px bg-border sm:block" />
              <span>98% client satisfaction</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-bold text-navy">
              Everything you need to run your crew
            </h2>
            <p className="mt-3 text-text-secondary">
              From the job site to the bank, Proofly has you covered.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card
                  key={feature.title}
                  variant="bordered"
                  padding="lg"
                  className="text-center transition-shadow hover:shadow-elevation-1"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-50">
                    <Icon size={22} className="text-primary-500" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-navy">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm text-text-secondary">
                    {feature.description}
                  </p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-ice py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-bold text-navy">
              How It Works
            </h2>
            <p className="mt-3 text-text-secondary">
              Three steps to better job management
            </p>
          </div>

          <div className="relative mx-auto max-w-3xl">
            {/* Dashed connector line */}
            <div className="absolute left-1/2 top-8 hidden h-px w-[60%] -translate-x-1/2 border-t-2 border-dashed border-primary-500/30 lg:block" />

            <div className="grid gap-8 lg:grid-cols-3">
              {steps.map((step) => (
                <div key={step.num} className="relative text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-500 text-2xl font-bold text-white shadow-lg">
                    {step.num}
                  </div>
                  <p className="text-sm font-medium text-text-primary">
                    {step.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="font-display text-3xl font-bold text-navy">
              Simple, transparent pricing
            </h2>
            <p className="mt-3 text-text-secondary">
              Start free. Scale as you grow.
            </p>

            {/* Monthly/Annual Toggle */}
            <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-gray-100 p-1">
              <button
                onClick={() => setIsAnnual(false)}
                className={cn(
                  'rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                  !isAnnual
                    ? 'bg-primary-500 text-white shadow-sm'
                    : 'text-text-secondary hover:text-text-primary'
                )}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsAnnual(true)}
                className={cn(
                  'rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                  isAnnual
                    ? 'bg-primary-500 text-white shadow-sm'
                    : 'text-text-secondary hover:text-text-primary'
                )}
              >
                Annual
                <span className="ml-1 text-xs opacity-70">Save 20%</span>
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => {
              const price = isAnnual ? plan.annualPrice : plan.price
              return (
                <Card
                  key={plan.id}
                  variant="bordered"
                  padding="lg"
                  className={cn(
                    'relative flex flex-col',
                    plan.highlighted &&
                      'border-primary-500 ring-2 ring-primary-500/20'
                  )}
                >
                  {plan.highlighted && (
                    <Badge
                      variant="info"
                      className="absolute -top-3 left-1/2 -translate-x-1/2"
                    >
                      Most Popular
                    </Badge>
                  )}
                  <div className="mb-6">
                    <h3 className="font-display text-lg font-semibold text-navy">
                      {plan.name}
                    </h3>
                    <div className="mt-2">
                      <span className="text-3xl font-bold text-navy">
                        {formatCurrency(price)}
                      </span>
                      <span className="text-sm text-text-secondary">/mo</span>
                    </div>
                    <p className="mt-2 text-sm text-text-secondary">
                      {plan.description}
                    </p>
                  </div>

                  <ul className="mb-8 flex-1 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-text-secondary"
                      >
                        <Check
                          size={16}
                          className="mt-0.5 shrink-0 text-success"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={plan.highlighted ? 'primary' : 'outline'}
                    fullWidth
                  >
                    {plan.cta}
                  </Button>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-ice py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-bold text-navy">
              What contractors are saying
            </h2>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.id}
                variant="bordered"
                padding="lg"
                className="w-[340px] shrink-0"
              >
                <div className="space-y-4">
                  {/* Stars */}
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={cn(
                          i < testimonial.rating
                            ? 'fill-warning text-warning'
                            : 'text-gray-200'
                        )}
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-sm leading-relaxed text-text-secondary">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold text-text-primary">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-text-secondary">
                        {testimonial.company} &middot; {testimonial.city}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-navy py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-white">
            Ready to prove your work?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            Join thousands of contractors who document jobs, collect payments, and
            grow their business with Proofly.
          </p>
          <div className="mt-8">
            <Button
              variant="primary"
              size="lg"
              className="bg-white text-primary-500 hover:bg-white/90 active:bg-white/80"
            >
              Start Free Trial
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
