import { useState } from 'react'
import { pricingPlans } from '@/data'
import { formatCurrency } from '@/lib/formatters'
import { cn } from '@/lib/cn'
import { Button, Card, Badge } from '@/components/ui'
import { Check } from 'lucide-react'

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false)

  return (
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="font-display text-3xl font-bold text-navy lg:text-4xl">
            Pricing
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-text-secondary">
            Choose the plan that grows with your business. All plans include a
            14-day free trial.
          </p>

          {/* Monthly/Annual Toggle */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-full bg-gray-100 p-1">
            <button
              onClick={() => setIsAnnual(false)}
              className={cn(
                'rounded-full px-5 py-2 text-sm font-medium transition-colors',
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
                'rounded-full px-5 py-2 text-sm font-medium transition-colors',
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

        {/* Pricing Cards */}
        <div className="grid gap-8 lg:grid-cols-3">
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
                    'border-primary-500 ring-2 ring-primary-500/20 lg:scale-105'
                )}
              >
                {plan.highlighted && (
                  <Badge
                    variant="info"
                    size="md"
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2"
                  >
                    Most Popular
                  </Badge>
                )}

                {/* Plan Header */}
                <div className="mb-8">
                  <h2 className="font-display text-xl font-bold text-navy">
                    {plan.name}
                  </h2>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-navy">
                      {formatCurrency(price)}
                    </span>
                    <span className="text-text-secondary">/month</span>
                  </div>
                  {isAnnual && (
                    <p className="mt-1 text-xs text-success">
                      {formatCurrency(plan.annualPrice * 12)}/year &mdash; you
                      save {formatCurrency((plan.price - plan.annualPrice) * 12)}
                    </p>
                  )}
                  <p className="mt-3 text-sm text-text-secondary">
                    {plan.description}
                  </p>
                </div>

                {/* Feature List */}
                <ul className="mb-8 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-text-primary"
                    >
                      <Check
                        size={18}
                        className="mt-0.5 shrink-0 text-success"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  variant={plan.highlighted ? 'primary' : 'outline'}
                  size="lg"
                  fullWidth
                >
                  {plan.cta}
                </Button>
              </Card>
            )
          })}
        </div>

        {/* FAQ tease */}
        <div className="mt-16 text-center">
          <p className="text-text-secondary">
            Have questions?{' '}
            <a
              href="mailto:hello@proofly.app"
              className="font-medium text-primary-500 hover:text-primary-600 transition-colors"
            >
              Contact us
            </a>{' '}
            &mdash; we respond within 24 hours.
          </p>
        </div>
      </div>
    </div>
  )
}
