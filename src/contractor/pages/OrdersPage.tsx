import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Search, ClipboardList } from 'lucide-react'
import { cn } from '@/lib/cn'
import { orders } from '@/data'
import { timeAgo } from '@/lib/formatters'
import { Button, Input, Tabs, EmptyState } from '@/components/ui'
import { OrderCard } from '@/components/domain'
import type { OrderStatus } from '@/data/types'

const filterTabs = [
  { label: 'All', value: 'all' },
  { label: 'Scoping', value: 'scoping' },
  { label: 'Active', value: 'active' },
  { label: 'Closing', value: 'closing' },
  { label: 'Completed', value: 'completed' },
  { label: 'Archived', value: 'archived' },
]

function matchesTab(status: OrderStatus, tab: string): boolean {
  if (tab === 'all') return true
  if (tab === 'active') return status === 'in-progress' || status === 'scheduled'
  if (tab === 'archived') return false // no archived status in data currently
  return status === tab
}

export default function OrdersPage() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('all')
  const [search, setSearch] = useState('')

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      // Tab filter
      if (!matchesTab(order.status, activeTab)) return false

      // Search filter
      if (search.trim()) {
        const q = search.toLowerCase()
        return (
          order.jobName.toLowerCase().includes(q) ||
          order.client.name.toLowerCase().includes(q)
        )
      }

      return true
    })
  }, [activeTab, search])

  // Compute tab counts
  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const tab of filterTabs) {
      counts[tab.value] = orders.filter((o) => matchesTab(o.status, tab.value)).length
    }
    return counts
  }, [])

  const tabItems = filterTabs.map((tab) => ({
    ...tab,
    count: tabCounts[tab.value],
  }))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-display text-2xl font-semibold text-navy">Orders</h1>
        <Button icon={Plus} onClick={() => navigate('/app/orders/new')}>
          New Order
        </Button>
      </div>

      {/* Filter tabs */}
      <Tabs
        items={tabItems}
        value={activeTab}
        onChange={setActiveTab}
        variant="underline"
      />

      {/* Search */}
      <div className="max-w-sm">
        <Input
          icon={Search}
          placeholder="Search by job or client name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Order grid */}
      {filteredOrders.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredOrders.map((order) => {
            // Find last activity from timeline
            const lastEvent = order.timeline.length > 0
              ? order.timeline.reduce((latest, event) =>
                  new Date(event.timestamp) > new Date(latest.timestamp) ? event : latest
                , order.timeline[0])
              : null

            return (
              <OrderCard
                key={order.id}
                jobName={order.jobName}
                clientName={order.client.name}
                address={`${order.client.address}, ${order.client.city}`}
                status={order.status}
                totalAmount={order.totalAmount}
                photoCount={order.photos.length}
                lastActivity={lastEvent ? timeAgo(lastEvent.timestamp) : undefined}
                progress={order.progress}
                onClick={() => navigate(`/app/orders/${order.id}`)}
              />
            )
          })}
        </div>
      ) : (
        <EmptyState
          icon={ClipboardList}
          title="No orders found"
          description={
            search.trim()
              ? `No orders match "${search}". Try a different search term.`
              : 'No orders in this category yet.'
          }
        />
      )}
    </div>
  )
}
