import { useState, useMemo } from 'react'
import {
  FileText,
  Send,
  Eye,
  RefreshCw,
} from 'lucide-react'
import { formatDate } from '@/lib/formatters'
import { documents } from '@/data'
import type { DocumentWithContext } from '@/data/documents'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Tabs } from '@/components/ui/Tabs'
import { DataTable } from '@/components/data-display/DataTable'
import StatusBadge from '@/components/domain/StatusBadge'

const TYPE_VARIANTS: Record<string, { label: string; variant: 'default' | 'info' | 'success' | 'warning' | 'error' }> = {
  contract: { label: 'Contract', variant: 'info' },
  'work-auth': { label: 'Work Auth', variant: 'info' },
  'change-order': { label: 'Change Order', variant: 'warning' },
  'progress-payment': { label: 'Progress Payment', variant: 'success' },
  completion: { label: 'Completion', variant: 'success' },
  warranty: { label: 'Warranty', variant: 'default' },
  'lien-waiver': { label: 'Lien Waiver', variant: 'default' },
  notice: { label: 'Notice', variant: 'warning' },
}

export default function DocumentsPage() {
  const [filter, setFilter] = useState('all')

  const filteredDocuments = useMemo(() => {
    if (filter === 'all') return documents
    return documents.filter((d) => d.status === filter)
  }, [filter])

  const filterTabs = useMemo(
    () => [
      { label: 'All', value: 'all', count: documents.length },
      {
        label: 'Draft',
        value: 'draft',
        count: documents.filter((d) => d.status === 'draft').length,
      },
      {
        label: 'Sent',
        value: 'sent',
        count: documents.filter((d) => d.status === 'sent').length,
      },
      {
        label: 'Signed',
        value: 'signed',
        count: documents.filter((d) => d.status === 'signed').length,
      },
      {
        label: 'Expired',
        value: 'expired',
        count: documents.filter((d) => d.status === 'expired').length,
      },
    ],
    []
  )

  const columns = [
    {
      key: 'name',
      header: 'Document Name',
      render: (item: DocumentWithContext) => (
        <div className="flex items-center gap-2">
          <FileText size={16} className="shrink-0 text-text-secondary" />
          <span className="text-sm font-medium text-text-primary">
            {item.name}
          </span>
        </div>
      ),
    },
    {
      key: 'jobName',
      header: 'Job Name',
      render: (item: DocumentWithContext) => (
        <div>
          <p className="text-sm text-text-primary">{item.jobName}</p>
          <p className="text-xs text-text-secondary">{item.clientName}</p>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      render: (item: DocumentWithContext) => {
        const typeInfo = TYPE_VARIANTS[item.type] || {
          label: item.type,
          variant: 'default' as const,
        }
        return (
          <Badge variant={typeInfo.variant} size="sm">
            {typeInfo.label}
          </Badge>
        )
      },
    },
    {
      key: 'status',
      header: 'Status',
      render: (item: DocumentWithContext) => (
        <StatusBadge status={item.status} />
      ),
    },
    {
      key: 'createdAt',
      header: 'Created',
      sortable: true,
      render: (item: DocumentWithContext) => (
        <span className="text-sm text-text-secondary">
          {formatDate(item.createdAt)}
        </span>
      ),
    },
    {
      key: 'signedAt',
      header: 'Signed Date',
      render: (item: DocumentWithContext) => (
        <span className="text-sm text-text-secondary">
          {item.signedAt ? formatDate(item.signedAt) : '--'}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item: DocumentWithContext) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" icon={Eye}>
            View
          </Button>
          {item.status === 'draft' && (
            <Button variant="outline" size="sm" icon={Send}>
              Send for Signature
            </Button>
          )}
          {item.status === 'sent' && (
            <Button variant="outline" size="sm" icon={RefreshCw}>
              Resend
            </Button>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <h1 className="font-display text-2xl font-semibold text-navy">
        Documents
      </h1>

      {/* Filter tabs */}
      <Tabs items={filterTabs} value={filter} onChange={setFilter} />

      {/* Table */}
      <Card variant="bordered" padding="none">
        <DataTable
          columns={columns}
          data={filteredDocuments}
          emptyMessage="No documents found for this filter."
        />
      </Card>
    </div>
  )
}
