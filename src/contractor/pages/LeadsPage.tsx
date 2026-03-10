import { useState, useMemo } from 'react'
import { Plus, Phone, Mail, MapPin, Calendar, FileText } from 'lucide-react'
import { leads } from '@/data'
import type { Lead, LeadStatus } from '@/data/types'
import { JOB_TYPES } from '@/lib/constants'
import { formatCurrency, formatDate } from '@/lib/formatters'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { Tabs } from '@/components/ui/Tabs'
import { DataTable, type Column } from '@/components/data-display/DataTable'
import StatusBadge from '@/components/domain/StatusBadge'

type TabValue = 'all' | LeadStatus

const TAB_ITEMS: { label: string; value: TabValue }[] = [
  { label: 'All', value: 'all' },
  { label: 'New', value: 'new' },
  { label: 'Contacted', value: 'contacted' },
  { label: 'Estimate Sent', value: 'estimate-sent' },
  { label: 'Won', value: 'won' },
  { label: 'Lost', value: 'lost' },
]

const SOURCE_OPTIONS = [
  { value: 'website', label: 'Website' },
  { value: 'referral', label: 'Referral' },
  { value: 'google', label: 'Google' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'manual', label: 'Manual' },
]

const SOURCE_LABELS: Record<string, string> = {
  website: 'Website',
  referral: 'Referral',
  google: 'Google',
  facebook: 'Facebook',
  manual: 'Manual',
}

const JOB_TYPE_OPTIONS = JOB_TYPES.map((jt) => ({
  value: jt,
  label: jt,
}))

export default function LeadsPage() {
  const [activeTab, setActiveTab] = useState<TabValue>('all')
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)

  const filteredLeads = useMemo(() => {
    if (activeTab === 'all') return leads
    return leads.filter((lead) => lead.status === activeTab)
  }, [activeTab])

  const tabItems = useMemo(() => {
    return TAB_ITEMS.map((tab) => ({
      ...tab,
      count:
        tab.value === 'all'
          ? leads.length
          : leads.filter((l) => l.status === tab.value).length,
    }))
  }, [])

  const columns: Column<Lead>[] = [
    {
      key: 'clientName',
      header: 'Client Name',
      sortable: true,
      render: (item) => (
        <span className="font-medium text-text-primary">{item.clientName}</span>
      ),
    },
    {
      key: 'clientPhone',
      header: 'Phone',
      render: (item) => (
        <span className="text-text-secondary">{item.clientPhone}</span>
      ),
    },
    {
      key: 'jobType',
      header: 'Job Type',
      sortable: true,
    },
    {
      key: 'city',
      header: 'Location',
      sortable: true,
    },
    {
      key: 'source',
      header: 'Source',
      render: (item) => (
        <span className="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-text-secondary">
          {SOURCE_LABELS[item.source] || item.source}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (item) => <StatusBadge status={item.status} />,
    },
    {
      key: 'estimatedValue',
      header: 'Value',
      sortable: true,
      render: (item) => (
        <span className="font-medium">{formatCurrency(item.estimatedValue)}</span>
      ),
    },
    {
      key: 'createdAt',
      header: 'Date Added',
      sortable: true,
      render: (item) => (
        <span className="text-text-secondary">{formatDate(item.createdAt)}</span>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-navy">Leads</h1>
        <Button
          variant="primary"
          icon={Plus}
          onClick={() => setAddModalOpen(true)}
        >
          Add Lead
        </Button>
      </div>

      {/* Filter Tabs */}
      <Tabs
        items={tabItems}
        value={activeTab}
        onChange={(val) => setActiveTab(val as TabValue)}
        variant="underline"
      />

      {/* Lead Table */}
      <Card variant="bordered" padding="none">
        <DataTable<Lead>
          columns={columns}
          data={filteredLeads as unknown as Lead[]}
          onRowClick={(item) => setSelectedLead(item as unknown as Lead)}
          emptyMessage="No leads found for this filter."
        />
      </Card>

      {/* Add Lead Modal */}
      <AddLeadModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
      />

      {/* Lead Detail Modal */}
      {selectedLead && (
        <LeadDetailModal
          lead={selectedLead}
          open={!!selectedLead}
          onClose={() => setSelectedLead(null)}
        />
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Add Lead Modal                                                     */
/* ------------------------------------------------------------------ */

function AddLeadModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add New Lead"
      size="lg"
      footer={
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save Lead
          </Button>
        </div>
      }
    >
      <form onSubmit={handleSave} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input label="Client Name" placeholder="Full name" />
          <Input label="Phone" type="tel" placeholder="(512) 555-0000" />
        </div>

        <Input label="Email" type="email" placeholder="client@email.com" />

        <Select
          label="Job Type"
          options={JOB_TYPE_OPTIONS}
          placeholder="Select job type"
          defaultValue=""
        />

        <Input label="Address" placeholder="Street address, city, state" />

        <Select
          label="Source"
          options={SOURCE_OPTIONS}
          placeholder="How did they find you?"
          defaultValue=""
        />

        <Textarea
          label="Notes"
          placeholder="Any details about this lead..."
          rows={3}
        />
      </form>
    </Modal>
  )
}

/* ------------------------------------------------------------------ */
/*  Lead Detail Modal                                                  */
/* ------------------------------------------------------------------ */

function LeadDetailModal({
  lead,
  open,
  onClose,
}: {
  lead: Lead
  open: boolean
  onClose: () => void
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={lead.clientName}
      description={lead.jobType}
      size="lg"
      footer={
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={onClose}>
            Archive
          </Button>
          <Button variant="primary" size="lg" onClick={onClose}>
            Convert to Order
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Status & Value */}
        <div className="flex items-center gap-4">
          <StatusBadge status={lead.status} />
          <span className="text-lg font-semibold text-text-primary">
            {formatCurrency(lead.estimatedValue)}
          </span>
        </div>

        {/* Contact Info */}
        <Card variant="bordered" padding="sm">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Phone size={16} className="shrink-0 text-text-secondary" />
              <span className="text-text-primary">{lead.clientPhone}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail size={16} className="shrink-0 text-text-secondary" />
              <span className="text-text-primary">{lead.clientEmail}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin size={16} className="shrink-0 text-text-secondary" />
              <span className="text-text-primary">
                {lead.address}, {lead.city}
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Calendar size={16} className="shrink-0 text-text-secondary" />
              <span className="text-text-primary">
                Added {formatDate(lead.createdAt)}
              </span>
            </div>
          </div>
        </Card>

        {/* Source */}
        <div>
          <p className="mb-1 text-xs font-medium uppercase text-text-secondary">
            Source
          </p>
          <span className="rounded bg-gray-100 px-2 py-1 text-sm text-text-primary">
            {SOURCE_LABELS[lead.source] || lead.source}
          </span>
        </div>

        {/* Notes */}
        {lead.notes && (
          <div>
            <p className="mb-1 text-xs font-medium uppercase text-text-secondary">
              Notes
            </p>
            <p className="text-sm leading-relaxed text-text-primary">
              {lead.notes}
            </p>
          </div>
        )}

        {/* Activity Notes (mock) */}
        <div>
          <p className="mb-3 text-xs font-medium uppercase text-text-secondary">
            Activity
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-50">
                <FileText size={14} className="text-primary-500" />
              </div>
              <div>
                <p className="text-sm text-text-primary">
                  Lead created from {SOURCE_LABELS[lead.source] || lead.source} inquiry
                </p>
                <p className="text-xs text-text-secondary">
                  {formatDate(lead.createdAt)}
                </p>
              </div>
            </div>
            {lead.updatedAt !== lead.createdAt && (
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/10">
                  <FileText size={14} className="text-accent" />
                </div>
                <div>
                  <p className="text-sm text-text-primary">
                    Lead updated
                  </p>
                  <p className="text-xs text-text-secondary">
                    {formatDate(lead.updatedAt)}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Modal>
  )
}
