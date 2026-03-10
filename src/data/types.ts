export type Rank = 'A' | 'B' | 'C' | 'D'
export type JobStatus = 'upcoming' | 'in-progress' | 'completed'
export type OrderStatus = 'lead' | 'scoping' | 'scheduled' | 'in-progress' | 'closing' | 'completed'
export type LeadStatus = 'new' | 'contacted' | 'estimate-sent' | 'won' | 'lost'
export type LeadSource = 'website' | 'referral' | 'google' | 'facebook' | 'manual'
export type PaymentStatus = 'pending' | 'paid' | 'overdue' | 'disputed'
export type PaymentMethod = 'stripe' | 'paypal' | 'ach' | 'check' | 'cash'
export type DocumentType = 'contract' | 'work-auth' | 'change-order' | 'progress-payment' | 'completion' | 'warranty' | 'lien-waiver' | 'notice'
export type DocumentStatus = 'draft' | 'sent' | 'signed' | 'expired'
export type PhotoCategory = 'before' | 'during' | 'after'

export interface Client {
  id: string
  name: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zip: string
}

export interface Installer {
  id: string
  name: string
  avatar?: string
  phone: string
  email: string
  rank: Rank
  specialties: string[]
  rating: number
  completedJobs: number
  onTimeRate: number
  photoComplianceRate: number
  daysActive: number
  payRate: number
  status: 'available' | 'on-job' | 'offline'
  clockedIn: boolean
  clockInTime?: string
  currentJobId?: string
  available: boolean
  penalties: PenaltyFlag[]
}

export interface PenaltyFlag {
  id: string
  type: 'late-clock-in' | 'missing-photos' | 'incomplete-cleanup' | 'safety-violation'
  description: string
  date: string
  severity: 'warning' | 'critical'
  resolved: boolean
}

export interface Lead {
  id: string
  clientName: string
  clientEmail: string
  clientPhone: string
  address: string
  city: string
  jobType: string
  source: LeadSource
  status: LeadStatus
  estimatedValue: number
  assignedTo: string
  notes: string
  createdAt: string
  updatedAt: string
}

export interface ScopeItem {
  id: string
  description: string
  quantity: number
  unit: string
  unitPrice: number
  total: number
}

export interface Photo {
  id: string
  url: string
  thumbnail: string
  category: PhotoCategory
  uploadedBy: string
  uploadedAt: string
  caption?: string
  flagged: boolean
}

export interface Document {
  id: string
  name: string
  type: DocumentType
  status: DocumentStatus
  createdAt: string
  signedAt?: string
  signedBy?: string
}

export interface TimelineEvent {
  id: string
  type: 'status-change' | 'photo-upload' | 'payment' | 'document' | 'assignment' | 'note' | 'clock-in' | 'clock-out'
  title: string
  description: string
  timestamp: string
  actor: string
  actorAvatar?: string
}

export interface Payment {
  id: string
  description: string
  amount: number
  method: PaymentMethod
  status: PaymentStatus
  dueDate: string
  paidDate?: string
}

export interface Order {
  id: string
  orderNumber: string
  jobName: string
  client: Client
  status: OrderStatus
  scope: ScopeItem[]
  photos: Photo[]
  documents: Document[]
  timeline: TimelineEvent[]
  payments: Payment[]
  assignedInstallers: string[]
  totalAmount: number
  paidAmount: number
  scheduledDate?: string
  startDate?: string
  completionDate?: string
  createdAt: string
  progress: number
}

export interface Job {
  id: string
  orderId: string
  title: string
  address: string
  clientName: string
  status: JobStatus
  startTime?: string
  estimatedDuration: string
  requiredRank: Rank
  requiredSkills: string[]
  payEstimate: number
  photoCount: number
  assignedInstallers: string[]
}

export interface ScheduleEvent {
  id: string
  orderId: string
  title: string
  date: string
  startTime: string
  endTime: string
  installerIds: string[]
  status: 'scheduled' | 'in-progress' | 'completed'
  color: string
}

export interface ActivityLogEntry {
  id: string
  type: 'photo-upload' | 'clock-in' | 'clock-out' | 'sign-off' | 'payment' | 'status-change' | 'assignment'
  message: string
  timestamp: string
  actor: string
  actorAvatar?: string
}

export interface PricingPlan {
  id: string
  name: string
  price: number
  annualPrice: number
  description: string
  features: string[]
  highlighted: boolean
  cta: string
}

export interface Testimonial {
  id: string
  name: string
  company: string
  city: string
  avatar: string
  quote: string
  rating: number
}
