import type { Document } from './types'

export interface DocumentWithContext extends Document {
  orderId: string
  orderNumber: string
  jobName: string
  clientName: string
}

export const documents: DocumentWithContext[] = [
  // Order 1: Rodriguez Kitchen
  { id: 'doc-001-1', orderId: 'order-001', orderNumber: 'PRF-2026-001', jobName: 'Rodriguez Kitchen Remodel', clientName: 'Maria Rodriguez', name: 'Rodriguez Kitchen - Contract', type: 'contract', status: 'signed', createdAt: '2026-02-10T09:00:00', signedAt: '2026-02-12T14:30:00', signedBy: 'Maria Rodriguez' },
  { id: 'doc-001-2', orderId: 'order-001', orderNumber: 'PRF-2026-001', jobName: 'Rodriguez Kitchen Remodel', clientName: 'Maria Rodriguez', name: 'Rodriguez Kitchen - Work Authorization', type: 'work-auth', status: 'signed', createdAt: '2026-02-12T15:00:00', signedAt: '2026-02-13T10:00:00', signedBy: 'Maria Rodriguez' },
  { id: 'doc-001-3', orderId: 'order-001', orderNumber: 'PRF-2026-001', jobName: 'Rodriguez Kitchen Remodel', clientName: 'Maria Rodriguez', name: 'Rodriguez Kitchen - Change Order #1 (Sink Upgrade)', type: 'change-order', status: 'signed', createdAt: '2026-02-28T11:00:00', signedAt: '2026-03-01T09:00:00', signedBy: 'Maria Rodriguez' },
  { id: 'doc-001-4', orderId: 'order-001', orderNumber: 'PRF-2026-001', jobName: 'Rodriguez Kitchen Remodel', clientName: 'Maria Rodriguez', name: 'Rodriguez Kitchen - Progress Payment #2', type: 'progress-payment', status: 'sent', createdAt: '2026-03-08T10:00:00' },

  // Order 2: Johnson Deck
  { id: 'doc-002-1', orderId: 'order-002', orderNumber: 'PRF-2026-002', jobName: 'Johnson Deck Build', clientName: 'David Johnson', name: 'Johnson Deck - Contract', type: 'contract', status: 'signed', createdAt: '2026-02-22T10:00:00', signedAt: '2026-02-24T11:00:00', signedBy: 'David Johnson' },
  { id: 'doc-002-2', orderId: 'order-002', orderNumber: 'PRF-2026-002', jobName: 'Johnson Deck Build', clientName: 'David Johnson', name: 'Johnson Deck - Work Authorization', type: 'work-auth', status: 'signed', createdAt: '2026-02-24T12:00:00', signedAt: '2026-02-25T09:00:00', signedBy: 'David Johnson' },
  { id: 'doc-002-3', orderId: 'order-002', orderNumber: 'PRF-2026-002', jobName: 'Johnson Deck Build', clientName: 'David Johnson', name: 'Johnson Deck - Lien Waiver', type: 'lien-waiver', status: 'draft', createdAt: '2026-03-08T10:00:00' },

  // Order 3: Smith Bathroom
  { id: 'doc-003-1', orderId: 'order-003', orderNumber: 'PRF-2026-003', jobName: 'Smith Master Bathroom Renovation', clientName: 'Karen Smith', name: 'Smith Bathroom - Contract', type: 'contract', status: 'signed', createdAt: '2026-01-10T09:00:00', signedAt: '2026-01-12T16:00:00', signedBy: 'Karen Smith' },
  { id: 'doc-003-2', orderId: 'order-003', orderNumber: 'PRF-2026-003', jobName: 'Smith Master Bathroom Renovation', clientName: 'Karen Smith', name: 'Smith Bathroom - Work Authorization', type: 'work-auth', status: 'signed', createdAt: '2026-01-12T17:00:00', signedAt: '2026-01-14T09:00:00', signedBy: 'Karen Smith' },
  { id: 'doc-003-3', orderId: 'order-003', orderNumber: 'PRF-2026-003', jobName: 'Smith Master Bathroom Renovation', clientName: 'Karen Smith', name: 'Smith Bathroom - Completion Certificate', type: 'completion', status: 'sent', createdAt: '2026-03-07T10:00:00' },
  { id: 'doc-003-4', orderId: 'order-003', orderNumber: 'PRF-2026-003', jobName: 'Smith Master Bathroom Renovation', clientName: 'Karen Smith', name: 'Smith Bathroom - Warranty Document', type: 'warranty', status: 'draft', createdAt: '2026-03-07T10:30:00' },
  { id: 'doc-003-5', orderId: 'order-003', orderNumber: 'PRF-2026-003', jobName: 'Smith Master Bathroom Renovation', clientName: 'Karen Smith', name: 'Smith Bathroom - Lien Waiver', type: 'lien-waiver', status: 'sent', createdAt: '2026-03-08T09:00:00' },

  // Order 4: Davis Office
  { id: 'doc-004-1', orderId: 'order-004', orderNumber: 'PRF-2026-004', jobName: 'Davis Office Renovation', clientName: 'Robert Davis', name: 'Davis Office - Contract', type: 'contract', status: 'signed', createdAt: '2026-02-28T10:00:00', signedAt: '2026-03-02T11:00:00', signedBy: 'Robert Davis' },
  { id: 'doc-004-2', orderId: 'order-004', orderNumber: 'PRF-2026-004', jobName: 'Davis Office Renovation', clientName: 'Robert Davis', name: 'Davis Office - Work Authorization', type: 'work-auth', status: 'signed', createdAt: '2026-03-02T12:00:00', signedAt: '2026-03-03T09:00:00', signedBy: 'Robert Davis' },
  { id: 'doc-004-3', orderId: 'order-004', orderNumber: 'PRF-2026-004', jobName: 'Davis Office Renovation', clientName: 'Robert Davis', name: 'Davis Office - Notice of Commencement', type: 'notice', status: 'sent', createdAt: '2026-03-08T09:00:00' },

  // Order 5: Martinez Tile
  { id: 'doc-005-1', orderId: 'order-005', orderNumber: 'PRF-2026-005', jobName: 'Martinez Tile Install', clientName: 'Linda Martinez', name: 'Martinez Tile - Contract', type: 'contract', status: 'signed', createdAt: '2025-12-20T10:00:00', signedAt: '2025-12-22T09:00:00', signedBy: 'Linda Martinez' },
  { id: 'doc-005-2', orderId: 'order-005', orderNumber: 'PRF-2026-005', jobName: 'Martinez Tile Install', clientName: 'Linda Martinez', name: 'Martinez Tile - Completion Certificate', type: 'completion', status: 'signed', createdAt: '2026-01-14T10:00:00', signedAt: '2026-01-15T11:00:00', signedBy: 'Linda Martinez' },
  { id: 'doc-005-3', orderId: 'order-005', orderNumber: 'PRF-2026-005', jobName: 'Martinez Tile Install', clientName: 'Linda Martinez', name: 'Martinez Tile - Warranty', type: 'warranty', status: 'signed', createdAt: '2026-01-14T10:30:00', signedAt: '2026-01-15T11:05:00', signedBy: 'Linda Martinez' },
  { id: 'doc-005-4', orderId: 'order-005', orderNumber: 'PRF-2026-005', jobName: 'Martinez Tile Install', clientName: 'Linda Martinez', name: 'Martinez Tile - Lien Waiver', type: 'lien-waiver', status: 'signed', createdAt: '2026-01-14T10:45:00', signedAt: '2026-01-16T09:00:00', signedBy: 'Linda Martinez' },

  // Order 6: Anderson Drywall
  { id: 'doc-006-1', orderId: 'order-006', orderNumber: 'PRF-2026-006', jobName: 'Anderson Drywall Repair', clientName: 'Mike Anderson', name: 'Anderson Drywall - Estimate', type: 'contract', status: 'draft', createdAt: '2026-03-09T14:00:00' },
  { id: 'doc-006-2', orderId: 'order-006', orderNumber: 'PRF-2026-006', jobName: 'Anderson Drywall Repair', clientName: 'Mike Anderson', name: 'Anderson Drywall - Scope of Work', type: 'work-auth', status: 'draft', createdAt: '2026-03-09T14:30:00' },

  // Order 8: Garcia Basement
  { id: 'doc-008-1', orderId: 'order-008', orderNumber: 'PRF-2025-042', jobName: 'Garcia Basement Finishing', clientName: 'Elena Garcia', name: 'Garcia Basement - Contract', type: 'contract', status: 'signed', createdAt: '2025-10-25T10:00:00', signedAt: '2025-10-28T14:00:00', signedBy: 'Elena Garcia' },
  { id: 'doc-008-2', orderId: 'order-008', orderNumber: 'PRF-2025-042', jobName: 'Garcia Basement Finishing', clientName: 'Elena Garcia', name: 'Garcia Basement - Work Authorization', type: 'work-auth', status: 'signed', createdAt: '2025-10-28T15:00:00', signedAt: '2025-10-30T09:00:00', signedBy: 'Elena Garcia' },
  { id: 'doc-008-3', orderId: 'order-008', orderNumber: 'PRF-2025-042', jobName: 'Garcia Basement Finishing', clientName: 'Elena Garcia', name: 'Garcia Basement - Change Order #1 (Bar Addition)', type: 'change-order', status: 'signed', createdAt: '2025-11-20T10:00:00', signedAt: '2025-11-21T14:00:00', signedBy: 'Elena Garcia' },
  { id: 'doc-008-4', orderId: 'order-008', orderNumber: 'PRF-2025-042', jobName: 'Garcia Basement Finishing', clientName: 'Elena Garcia', name: 'Garcia Basement - Completion Certificate', type: 'completion', status: 'signed', createdAt: '2025-12-22T10:00:00', signedAt: '2025-12-23T11:00:00', signedBy: 'Elena Garcia' },
  { id: 'doc-008-5', orderId: 'order-008', orderNumber: 'PRF-2025-042', jobName: 'Garcia Basement Finishing', clientName: 'Elena Garcia', name: 'Garcia Basement - Warranty', type: 'warranty', status: 'signed', createdAt: '2025-12-22T10:30:00', signedAt: '2025-12-23T11:05:00', signedBy: 'Elena Garcia' },
]
