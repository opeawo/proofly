import { useState } from 'react'
import { cn } from '@/lib/cn'
import { Button, Card, Input } from '@/components/ui'
import { SignaturePad } from '@/components/domain'
import { CheckCircle2, ArrowLeft, FileText } from 'lucide-react'

type Step = 1 | 2 | 3 | 4

export default function ESignaturePage() {
  const [step, setStep] = useState<Step>(1)
  const [signatureDataUrl, setSignatureDataUrl] = useState<string | null>(null)
  const [typedName, setTypedName] = useState('')
  const [agreed, setAgreed] = useState(false)

  return (
    <div className="min-h-screen bg-ice">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-8 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-navy">Proofly</h2>
          <span className="text-sm text-text-secondary">
            Digital Signature
          </span>
        </header>

        {/* Step Indicator */}
        <div className="mb-8 flex items-center justify-center gap-2">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={cn(
                'h-2 w-8 rounded-full transition-colors',
                s <= step ? 'bg-primary-500' : 'bg-gray-200'
              )}
            />
          ))}
        </div>

        {/* Step 1: Document View */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center">
              <FileText size={32} className="mx-auto mb-2 text-primary-500" />
              <h1 className="font-display text-2xl font-bold text-navy">
                Rodriguez Kitchen &mdash; Work Authorization
              </h1>
              <p className="mt-1 text-sm text-text-secondary">
                Please review the document below before signing
              </p>
            </div>

            <Card variant="bordered" padding="lg">
              <div className="prose prose-sm max-w-none text-text-primary">
                <h3 className="font-display text-base font-semibold">
                  WORK AUTHORIZATION AGREEMENT
                </h3>

                <p className="text-sm leading-relaxed text-text-secondary">
                  This Work Authorization Agreement ("Agreement") is entered
                  into as of February 17, 2026 by and between Rodriguez
                  Contracting, LLC ("Contractor"), located at 4821 S Congress
                  Ave, Austin, TX 78745, and Maria Rodriguez ("Client"),
                  located at 1247 Oakwood Dr, Austin, TX 78704.
                </p>

                <p className="text-sm leading-relaxed text-text-secondary">
                  The Contractor agrees to perform the following scope of work
                  at the Client's property: removal of existing kitchen cabinets
                  and countertops, demolition of tile backsplash, plumbing
                  rough-in for new sink location, installation of custom shaker
                  cabinets (18 units), installation of quartz countertops (42
                  sq ft), subway tile backsplash (85 sq ft), undermount sink
                  and faucet installation, and final cleanup and touch-up. The
                  total agreed-upon price for the project is $28,500.00.
                </p>

                <p className="text-sm leading-relaxed text-text-secondary">
                  Payment shall be made in four installments: 30% deposit due
                  upon signing ($8,550), 30% progress payment upon cabinet
                  installation ($8,550), 20% progress payment upon countertop
                  installation ($5,700), and 20% final payment upon project
                  completion ($5,700). Work is estimated to begin on February
                  17, 2026 and be substantially completed by March 28, 2026,
                  subject to weather delays and material availability.
                </p>

                <p className="text-sm leading-relaxed text-text-secondary">
                  The Client authorizes the Contractor to proceed with the
                  above-described work and acknowledges that any changes to the
                  scope of work will require a separate written change order
                  signed by both parties. The Contractor shall maintain all
                  required licenses, insurance, and permits throughout the
                  duration of the project.
                </p>

                {/* Signature field highlights */}
                <div className="mt-6 space-y-4">
                  <div className="rounded-button border-2 border-dashed border-primary-500 bg-primary-50/50 px-4 py-3">
                    <p className="text-xs font-medium text-primary-500">
                      CLIENT SIGNATURE
                    </p>
                    <div className="mt-1 h-10 w-48 rounded border border-primary-300 bg-white" />
                  </div>
                  <div className="rounded-button border-2 border-dashed border-primary-500 bg-primary-50/50 px-4 py-3">
                    <p className="text-xs font-medium text-primary-500">
                      DATE
                    </p>
                    <div className="mt-1 h-10 w-32 rounded border border-primary-300 bg-white" />
                  </div>
                </div>
              </div>
            </Card>

            <div className="flex justify-end">
              <Button
                variant="primary"
                size="lg"
                onClick={() => setStep(2)}
              >
                Ready to Sign
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Signature Capture */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="font-display text-2xl font-bold text-navy">
                Sign with your finger
              </h1>
              <p className="mt-1 text-sm text-text-secondary">
                Draw your signature in the box below
              </p>
            </div>

            <Card variant="bordered" padding="lg">
              <div className="space-y-6">
                <SignaturePad
                  onSignature={(dataUrl) => setSignatureDataUrl(dataUrl)}
                  width={600}
                  height={200}
                />

                <Input
                  label="Typed Name"
                  placeholder="Enter your full legal name"
                  value={typedName}
                  onChange={(e) => setTypedName(e.target.value)}
                />

                <div>
                  <label className="text-sm font-medium text-text-primary">
                    Date
                  </label>
                  <p className="mt-1 text-sm text-text-secondary">
                    March 10, 2026
                  </p>
                </div>
              </div>
            </Card>

            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                icon={ArrowLeft}
                onClick={() => setStep(1)}
              >
                Back
              </Button>
              <Button
                variant="primary"
                size="lg"
                disabled={!signatureDataUrl || !typedName.trim()}
                onClick={() => setStep(3)}
              >
                Continue
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Confirm */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="font-display text-2xl font-bold text-navy">
                Confirm Your Signature
              </h1>
              <p className="mt-1 text-sm text-text-secondary">
                Review your signature and confirm
              </p>
            </div>

            <Card variant="bordered" padding="lg">
              <div className="space-y-6">
                <div>
                  <p className="mb-2 text-sm font-medium text-text-primary">
                    Your Signature
                  </p>
                  {signatureDataUrl && (
                    <div className="rounded-card border border-border bg-white p-4">
                      <img
                        src={signatureDataUrl}
                        alt="Your signature"
                        className="mx-auto h-24 object-contain"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-sm text-text-secondary">
                    Signed as:{' '}
                    <span className="font-semibold text-text-primary">
                      {typedName}
                    </span>
                  </p>
                  <p className="text-sm text-text-secondary">
                    Date: March 10, 2026
                  </p>
                </div>

                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-border text-primary-500 focus:ring-primary-500"
                  />
                  <span className="text-sm text-text-primary">
                    I agree this is my legal signature and I understand this
                    document is legally binding.
                  </span>
                </label>
              </div>
            </Card>

            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                icon={ArrowLeft}
                onClick={() => setStep(2)}
              >
                Back
              </Button>
              <Button
                variant="primary"
                size="lg"
                disabled={!agreed}
                onClick={() => setStep(4)}
              >
                Submit Signature
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Confirmation */}
        {step === 4 && (
          <div className="space-y-6 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-success-light">
              <CheckCircle2
                size={48}
                className="animate-[scale-in_0.3s_ease-out] text-success"
              />
            </div>

            <div>
              <h1 className="font-display text-2xl font-bold text-navy">
                Document Signed Successfully
              </h1>
              <p className="mt-3 text-sm text-text-secondary">
                Rodriguez Kitchen &mdash; Work Authorization
              </p>
              <p className="text-sm text-text-secondary">
                Signed March 10, 2026 &middot; 2:34pm
              </p>
            </div>

            <Card variant="bordered" padding="md" className="mx-auto max-w-md">
              <div className="space-y-2 text-left">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Document</span>
                  <span className="font-medium text-text-primary">
                    Work Authorization
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Project</span>
                  <span className="font-medium text-text-primary">
                    Rodriguez Kitchen Remodel
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Signed By</span>
                  <span className="font-medium text-text-primary">
                    {typedName || 'Maria Rodriguez'}
                  </span>
                </div>
              </div>
            </Card>

            <div className="pt-4">
              <a
                href="/c/rx92k"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary-500 hover:text-primary-600 transition-colors"
              >
                <ArrowLeft size={16} />
                Back to Project
              </a>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 border-t border-border pt-6 text-center">
          <p className="text-xs text-text-secondary">
            Powered by{' '}
            <span className="font-semibold text-primary-500">Proofly</span>{' '}
            &mdash; Secure digital document signing
          </p>
        </footer>
      </div>

      {/* Animation keyframes */}
      <style>{`
        @keyframes scale-in {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
