import { cn } from '@/lib/cn'

type StatusType = 'lead' | 'scoping' | 'scheduled' | 'in-progress' | 'closing' | 'completed' |
  'new' | 'contacted' | 'estimate-sent' | 'won' | 'lost' |
  'pending' | 'paid' | 'overdue' | 'disputed' |
  'draft' | 'sent' | 'signed' | 'expired' |
  'available' | 'on-job' | 'offline' |
  'upcoming' | 'warning' | 'critical'

const statusStyles: Record<string, string> = {
  // Order statuses
  'lead': 'bg-gray-100 text-text-secondary',
  'scoping': 'bg-primary-50 text-primary-500',
  'scheduled': 'bg-primary-50 text-primary-500',
  'in-progress': 'bg-accent/10 text-accent',
  'closing': 'bg-warning-light text-warning',
  'completed': 'bg-success-light text-success',

  // Lead statuses
  'new': 'bg-primary-50 text-primary-500',
  'contacted': 'bg-accent/10 text-accent',
  'estimate-sent': 'bg-warning-light text-warning',
  'won': 'bg-success-light text-success',
  'lost': 'bg-error-light text-error',

  // Payment statuses
  'pending': 'bg-warning-light text-warning',
  'paid': 'bg-success-light text-success',
  'overdue': 'bg-error-light text-error',
  'disputed': 'bg-error-light text-error',

  // Document statuses
  'draft': 'bg-gray-100 text-text-secondary',
  'sent': 'bg-primary-50 text-primary-500',
  'signed': 'bg-success-light text-success',
  'expired': 'bg-error-light text-error',

  // Installer statuses
  'available': 'bg-success-light text-success',
  'on-job': 'bg-accent/10 text-accent',
  'offline': 'bg-gray-100 text-text-secondary',

  // Job statuses
  'upcoming': 'bg-primary-50 text-primary-500',

  // Severity
  'warning': 'bg-warning-light text-warning',
  'critical': 'bg-error-light text-error',
}

const statusLabels: Record<string, string> = {
  'lead': 'Lead',
  'scoping': 'Scoping',
  'scheduled': 'Scheduled',
  'in-progress': 'In Progress',
  'closing': 'Closing',
  'completed': 'Completed',
  'new': 'New',
  'contacted': 'Contacted',
  'estimate-sent': 'Estimate Sent',
  'won': 'Won',
  'lost': 'Lost',
  'pending': 'Pending',
  'paid': 'Paid',
  'overdue': 'Overdue',
  'disputed': 'Disputed',
  'draft': 'Draft',
  'sent': 'Sent',
  'signed': 'Signed',
  'expired': 'Expired',
  'available': 'Available',
  'on-job': 'On Job',
  'offline': 'Offline',
  'upcoming': 'Upcoming',
  'warning': 'Warning',
  'critical': 'Critical',
}

interface StatusBadgeProps {
  status: StatusType
  className?: string
}

export default function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap',
        statusStyles[status] || 'bg-gray-100 text-text-secondary',
        className
      )}
    >
      {statusLabels[status] || status}
    </span>
  )
}
