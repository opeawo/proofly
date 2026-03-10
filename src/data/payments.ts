import type { Payment } from './types'

export interface PaymentWithContext extends Payment {
  orderId: string
  orderNumber: string
  clientName: string
  jobName: string
}

export const payments: PaymentWithContext[] = [
  // Order 1: Rodriguez Kitchen
  { id: 'pay-001-1', orderId: 'order-001', orderNumber: 'PRF-2026-001', clientName: 'Maria Rodriguez', jobName: 'Rodriguez Kitchen Remodel', description: 'Deposit - 30%', amount: 8550, method: 'stripe', status: 'paid', dueDate: '2026-02-15', paidDate: '2026-02-18' },
  { id: 'pay-001-2', orderId: 'order-001', orderNumber: 'PRF-2026-001', clientName: 'Maria Rodriguez', jobName: 'Rodriguez Kitchen Remodel', description: 'Progress Payment #1 - 30%', amount: 8550, method: 'ach', status: 'paid', dueDate: '2026-03-01', paidDate: '2026-03-03' },
  { id: 'pay-001-3', orderId: 'order-001', orderNumber: 'PRF-2026-001', clientName: 'Maria Rodriguez', jobName: 'Rodriguez Kitchen Remodel', description: 'Progress Payment #2 - 20%', amount: 5700, method: 'stripe', status: 'pending', dueDate: '2026-03-15' },
  { id: 'pay-001-4', orderId: 'order-001', orderNumber: 'PRF-2026-001', clientName: 'Maria Rodriguez', jobName: 'Rodriguez Kitchen Remodel', description: 'Final Payment - 20%', amount: 5700, method: 'stripe', status: 'pending', dueDate: '2026-03-30' },

  // Order 2: Johnson Deck Build
  { id: 'pay-002-1', orderId: 'order-002', orderNumber: 'PRF-2026-002', clientName: 'David Johnson', jobName: 'Johnson Deck Build', description: 'Deposit - 30%', amount: 4560, method: 'stripe', status: 'paid', dueDate: '2026-02-28', paidDate: '2026-03-01' },
  { id: 'pay-002-2', orderId: 'order-002', orderNumber: 'PRF-2026-002', clientName: 'David Johnson', jobName: 'Johnson Deck Build', description: 'Progress Payment - 40%', amount: 6080, method: 'stripe', status: 'pending', dueDate: '2026-03-14' },
  { id: 'pay-002-3', orderId: 'order-002', orderNumber: 'PRF-2026-002', clientName: 'David Johnson', jobName: 'Johnson Deck Build', description: 'Final Payment - 30%', amount: 4560, method: 'stripe', status: 'pending', dueDate: '2026-03-28' },

  // Order 3: Smith Bathroom
  { id: 'pay-003-1', orderId: 'order-003', orderNumber: 'PRF-2026-003', clientName: 'Karen Smith', jobName: 'Smith Master Bathroom Renovation', description: 'Deposit - 30%', amount: 6600, method: 'stripe', status: 'paid', dueDate: '2026-01-15', paidDate: '2026-01-16' },
  { id: 'pay-003-2', orderId: 'order-003', orderNumber: 'PRF-2026-003', clientName: 'Karen Smith', jobName: 'Smith Master Bathroom Renovation', description: 'Progress Payment #1 - 30%', amount: 6600, method: 'ach', status: 'paid', dueDate: '2026-02-08', paidDate: '2026-02-10' },
  { id: 'pay-003-3', orderId: 'order-003', orderNumber: 'PRF-2026-003', clientName: 'Karen Smith', jobName: 'Smith Master Bathroom Renovation', description: 'Progress Payment #2 - 20%', amount: 4400, method: 'stripe', status: 'paid', dueDate: '2026-02-22', paidDate: '2026-02-25' },
  { id: 'pay-003-4', orderId: 'order-003', orderNumber: 'PRF-2026-003', clientName: 'Karen Smith', jobName: 'Smith Master Bathroom Renovation', description: 'Final Payment - 20%', amount: 4400, method: 'stripe', status: 'pending', dueDate: '2026-03-15' },

  // Order 4: Davis Office
  { id: 'pay-004-1', orderId: 'order-004', orderNumber: 'PRF-2026-004', clientName: 'Robert Davis', jobName: 'Davis Office Renovation', description: 'Deposit - 30%', amount: 13500, method: 'ach', status: 'paid', dueDate: '2026-03-07', paidDate: '2026-03-08' },
  { id: 'pay-004-2', orderId: 'order-004', orderNumber: 'PRF-2026-004', clientName: 'Robert Davis', jobName: 'Davis Office Renovation', description: 'Progress Payment #1 - 30%', amount: 13500, method: 'ach', status: 'pending', dueDate: '2026-04-01' },
  { id: 'pay-004-3', orderId: 'order-004', orderNumber: 'PRF-2026-004', clientName: 'Robert Davis', jobName: 'Davis Office Renovation', description: 'Progress Payment #2 - 20%', amount: 9000, method: 'ach', status: 'pending', dueDate: '2026-04-15' },
  { id: 'pay-004-4', orderId: 'order-004', orderNumber: 'PRF-2026-004', clientName: 'Robert Davis', jobName: 'Davis Office Renovation', description: 'Final Payment - 20%', amount: 9000, method: 'ach', status: 'pending', dueDate: '2026-04-30' },

  // Order 5: Martinez Tile
  { id: 'pay-005-1', orderId: 'order-005', orderNumber: 'PRF-2026-005', clientName: 'Linda Martinez', jobName: 'Martinez Tile Install', description: 'Deposit - 30%', amount: 2550, method: 'check', status: 'paid', dueDate: '2026-01-03', paidDate: '2026-01-03' },
  { id: 'pay-005-2', orderId: 'order-005', orderNumber: 'PRF-2026-005', clientName: 'Linda Martinez', jobName: 'Martinez Tile Install', description: 'Progress Payment - 40%', amount: 3400, method: 'check', status: 'paid', dueDate: '2026-01-10', paidDate: '2026-01-10' },
  { id: 'pay-005-3', orderId: 'order-005', orderNumber: 'PRF-2026-005', clientName: 'Linda Martinez', jobName: 'Martinez Tile Install', description: 'Final Payment - 30%', amount: 2550, method: 'check', status: 'paid', dueDate: '2026-01-15', paidDate: '2026-01-16' },

  // Order 8: Garcia Basement
  { id: 'pay-008-1', orderId: 'order-008', orderNumber: 'PRF-2025-042', clientName: 'Elena Garcia', jobName: 'Garcia Basement Finishing', description: 'Deposit - 30%', amount: 10500, method: 'ach', status: 'paid', dueDate: '2025-10-31', paidDate: '2025-11-01' },
  { id: 'pay-008-2', orderId: 'order-008', orderNumber: 'PRF-2025-042', clientName: 'Elena Garcia', jobName: 'Garcia Basement Finishing', description: 'Progress Payment #1 - 30%', amount: 10500, method: 'ach', status: 'paid', dueDate: '2025-11-18', paidDate: '2025-11-20' },
  { id: 'pay-008-3', orderId: 'order-008', orderNumber: 'PRF-2025-042', clientName: 'Elena Garcia', jobName: 'Garcia Basement Finishing', description: 'Progress Payment #2 - 20%', amount: 7000, method: 'ach', status: 'paid', dueDate: '2025-12-03', paidDate: '2025-12-05' },
  { id: 'pay-008-4', orderId: 'order-008', orderNumber: 'PRF-2025-042', clientName: 'Elena Garcia', jobName: 'Garcia Basement Finishing', description: 'Final Payment - 20%', amount: 7000, method: 'ach', status: 'paid', dueDate: '2025-12-22', paidDate: '2025-12-23' },
]
