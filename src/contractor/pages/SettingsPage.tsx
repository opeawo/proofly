import { useState } from 'react'
import {
  Building2,
  CreditCard,
  Users,
  Bell,
  Puzzle,
  Palette,
  Upload,
  UserPlus,
  ExternalLink,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Toggle } from '@/components/ui/Toggle'
import { Badge } from '@/components/ui/Badge'

const TEAM_MEMBERS = [
  {
    id: 'team-1',
    name: 'Alex Thompson',
    email: 'alex@proofly.app',
    role: 'Owner',
    avatar: 'https://picsum.photos/seed/alex/100/100',
  },
  {
    id: 'team-2',
    name: 'Jordan Rivera',
    email: 'jordan@proofly.app',
    role: 'Admin',
    avatar: 'https://picsum.photos/seed/jordan/100/100',
  },
  {
    id: 'team-3',
    name: 'Casey Park',
    email: 'casey@proofly.app',
    role: 'Estimator',
    avatar: 'https://picsum.photos/seed/casey/100/100',
  },
]

const INTEGRATIONS = [
  {
    id: 'stripe',
    name: 'Stripe',
    description: 'Accept credit card and ACH payments',
    connected: true,
    icon: '💳',
  },
  {
    id: 'paypal',
    name: 'PayPal',
    description: 'Accept PayPal payments from clients',
    connected: false,
    icon: '🅿️',
  },
  {
    id: 'ach',
    name: 'ACH Direct',
    description: 'Direct bank transfers for large payments',
    connected: false,
    icon: '🏦',
  },
]

interface NotificationSetting {
  label: string
  email: boolean
  sms: boolean
  push: boolean
}

export default function SettingsPage() {
  const [companyName, setCompanyName] = useState('Thompson Renovations LLC')
  const [companyAddress, setCompanyAddress] = useState(
    '2847 Congress Ave, Austin, TX 78704'
  )
  const [companyPhone, setCompanyPhone] = useState('(512) 555-0100')
  const [licenseNumber, setLicenseNumber] = useState('TX-RES-2024-08192')
  const [watermarkEnabled, setWatermarkEnabled] = useState(true)

  const [notifications, setNotifications] = useState<NotificationSetting[]>([
    { label: 'New lead received', email: true, sms: true, push: true },
    { label: 'Payment received', email: true, sms: false, push: true },
    { label: 'Document signed', email: true, sms: false, push: true },
    { label: 'Installer clocked in', email: false, sms: false, push: true },
    { label: 'Photo uploaded', email: false, sms: false, push: true },
    { label: 'Job status change', email: true, sms: true, push: true },
  ])

  const updateNotification = (
    index: number,
    channel: 'email' | 'sms' | 'push',
    value: boolean
  ) => {
    setNotifications((prev) =>
      prev.map((n, i) =>
        i === index ? { ...n, [channel]: value } : n
      )
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <h1 className="font-display text-2xl font-semibold text-navy">
        Settings
      </h1>

      {/* 1. Company Profile */}
      <Card variant="elevated" padding="md">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50">
            <Building2 size={20} className="text-primary-500" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-text-primary">
              Company Profile
            </h2>
            <p className="text-sm text-text-secondary">
              Your business information
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Company Name"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
          <Input
            label="License #"
            value={licenseNumber}
            onChange={(e) => setLicenseNumber(e.target.value)}
          />
          <Input
            label="Address"
            value={companyAddress}
            onChange={(e) => setCompanyAddress(e.target.value)}
            className="sm:col-span-2"
          />
          <Input
            label="Phone"
            value={companyPhone}
            onChange={(e) => setCompanyPhone(e.target.value)}
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-text-primary">
              Logo
            </label>
            <div className="flex h-[42px] items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-card border-2 border-dashed border-border bg-gray-50">
                <Upload size={16} className="text-text-secondary" />
              </div>
              <Button variant="outline" size="sm" icon={Upload}>
                Upload Logo
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <Button variant="primary">Save Changes</Button>
        </div>
      </Card>

      {/* 2. Billing */}
      <Card variant="elevated" padding="md">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success-light">
            <CreditCard size={20} className="text-success" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-text-primary">
              Billing
            </h2>
            <p className="text-sm text-text-secondary">
              Manage your subscription and payment method
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold text-text-primary">
                Pro Plan
              </span>
              <Badge variant="success" size="sm">
                Active
              </Badge>
            </div>
            <p className="mt-1 text-sm text-text-secondary">
              $149/mo - Billed monthly
            </p>
            <p className="mt-0.5 text-xs text-text-secondary">
              Payment method: Visa ending in 4242
            </p>
          </div>
          <Button variant="outline" icon={ExternalLink}>
            Manage Subscription
          </Button>
        </div>
      </Card>

      {/* 3. Team */}
      <Card variant="elevated" padding="md">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
              <Users size={20} className="text-accent" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-text-primary">
                Team
              </h2>
              <p className="text-sm text-text-secondary">
                Manage team members and roles
              </p>
            </div>
          </div>
          <Button variant="primary" size="sm" icon={UserPlus}>
            Add Team Member
          </Button>
        </div>

        <div className="divide-y divide-border">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
            >
              <div className="flex items-center gap-3">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    {member.name}
                  </p>
                  <p className="text-xs text-text-secondary">{member.email}</p>
                </div>
              </div>
              <Badge
                variant={member.role === 'Owner' ? 'info' : 'default'}
                size="sm"
              >
                {member.role}
              </Badge>
            </div>
          ))}
        </div>
      </Card>

      {/* 4. Notifications */}
      <Card variant="elevated" padding="md">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-warning-light">
            <Bell size={20} className="text-warning" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-text-primary">
              Notifications
            </h2>
            <p className="text-sm text-text-secondary">
              Choose how you want to be notified
            </p>
          </div>
        </div>

        {/* Header row */}
        <div className="mb-2 hidden items-center gap-4 sm:flex">
          <div className="flex-1" />
          <div className="w-16 text-center text-xs font-medium uppercase text-text-secondary">
            Email
          </div>
          <div className="w-16 text-center text-xs font-medium uppercase text-text-secondary">
            SMS
          </div>
          <div className="w-16 text-center text-xs font-medium uppercase text-text-secondary">
            Push
          </div>
        </div>

        <div className="divide-y divide-border">
          {notifications.map((notif, idx) => (
            <div
              key={notif.label}
              className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <span className="flex-1 text-sm text-text-primary">
                {notif.label}
              </span>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 sm:w-16 sm:justify-center">
                  <span className="text-xs text-text-secondary sm:hidden">
                    Email
                  </span>
                  <Toggle
                    checked={notif.email}
                    onChange={(v) => updateNotification(idx, 'email', v)}
                    size="sm"
                  />
                </div>
                <div className="flex items-center gap-1 sm:w-16 sm:justify-center">
                  <span className="text-xs text-text-secondary sm:hidden">
                    SMS
                  </span>
                  <Toggle
                    checked={notif.sms}
                    onChange={(v) => updateNotification(idx, 'sms', v)}
                    size="sm"
                  />
                </div>
                <div className="flex items-center gap-1 sm:w-16 sm:justify-center">
                  <span className="text-xs text-text-secondary sm:hidden">
                    Push
                  </span>
                  <Toggle
                    checked={notif.push}
                    onChange={(v) => updateNotification(idx, 'push', v)}
                    size="sm"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 5. Integrations */}
      <Card variant="elevated" padding="md">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50">
            <Puzzle size={20} className="text-primary-500" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-text-primary">
              Integrations
            </h2>
            <p className="text-sm text-text-secondary">
              Connect payment processors and services
            </p>
          </div>
        </div>

        <div className="divide-y divide-border">
          {INTEGRATIONS.map((integration) => (
            <div
              key={integration.id}
              className="flex items-center justify-between py-4 first:pt-0 last:pb-0"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{integration.icon}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-text-primary">
                      {integration.name}
                    </p>
                    {integration.connected ? (
                      <Badge variant="success" size="sm" dot>
                        Connected
                      </Badge>
                    ) : (
                      <Badge variant="default" size="sm">
                        Not Connected
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-text-secondary">
                    {integration.description}
                  </p>
                </div>
              </div>
              {integration.connected ? (
                <Button variant="outline" size="sm">
                  Disconnect
                </Button>
              ) : (
                <Button variant="primary" size="sm">
                  Connect
                </Button>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* 6. Branding */}
      <Card variant="elevated" padding="md">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
            <Palette size={20} className="text-accent" />
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-text-primary">
              Branding
            </h2>
            <p className="text-sm text-text-secondary">
              Customize your brand appearance
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Logo upload */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-text-primary">
              Brand Logo
            </label>
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-card border-2 border-dashed border-border bg-gray-50">
                <Upload size={24} className="text-text-secondary" />
              </div>
              <div>
                <Button variant="outline" size="sm" icon={Upload}>
                  Upload Logo
                </Button>
                <p className="mt-1 text-xs text-text-secondary">
                  PNG, JPG, or SVG. Max 2MB.
                </p>
              </div>
            </div>
          </div>

          {/* Watermark toggle */}
          <div className="flex items-center justify-between rounded-card border border-border p-4">
            <div>
              <p className="text-sm font-medium text-text-primary">
                Watermark on Social Content
              </p>
              <p className="text-xs text-text-secondary">
                Add your logo watermark to generated social media images
              </p>
            </div>
            <Toggle
              checked={watermarkEnabled}
              onChange={setWatermarkEnabled}
            />
          </div>
        </div>
      </Card>
    </div>
  )
}
