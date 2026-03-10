import { useState, useMemo } from 'react'
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Shield,
  UserPlus,
} from 'lucide-react'
import { cn } from '@/lib/cn'
import { scheduleEvents, installers, orders } from '@/data'
import type { ScheduleEvent } from '@/data/types'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Tabs } from '@/components/ui/Tabs'
import StatusBadge from '@/components/domain/StatusBadge'

const HOURS = Array.from({ length: 11 }, (_, i) => i + 7) // 7am-5pm

function formatHour(hour: number): string {
  if (hour === 0) return '12 AM'
  if (hour < 12) return `${hour} AM`
  if (hour === 12) return '12 PM'
  return `${hour - 12} PM`
}

function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

function getWeekDates(baseDate: Date): Date[] {
  const start = new Date(baseDate)
  const day = start.getDay()
  const diff = day === 0 ? -6 : 1 - day
  start.setDate(start.getDate() + diff)
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start)
    d.setDate(d.getDate() + i)
    return d
  })
}

function formatShortDate(d: Date): string {
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function formatDayName(d: Date): string {
  return d.toLocaleDateString('en-US', { weekday: 'short' })
}

function dateToStr(d: Date): string {
  return d.toISOString().split('T')[0]
}

export default function SchedulePage() {
  const [view, setView] = useState('week')
  const [weekOffset, setWeekOffset] = useState(0)

  const baseDate = useMemo(() => {
    const d = new Date('2026-03-10')
    d.setDate(d.getDate() + weekOffset * 7)
    return d
  }, [weekOffset])

  const weekDates = useMemo(() => getWeekDates(baseDate), [baseDate])

  const eventsForDay = (dateStr: string): ScheduleEvent[] => {
    return scheduleEvents.filter((e) => e.date === dateStr)
  }

  const getInstallerById = (id: string) =>
    installers.find((i) => i.id === id)

  const unassignedOrders = useMemo(
    () =>
      orders.filter(
        (o) =>
          (o.status === 'scheduled' || o.status === 'scoping' || o.status === 'lead') &&
          o.assignedInstallers.length === 0
      ),
    []
  )

  const gridStartMinutes = 7 * 60 // 7am
  const gridEndMinutes = 17 * 60 // 5pm
  const gridRange = gridEndMinutes - gridStartMinutes

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-display text-2xl font-semibold text-navy">
          Schedule
        </h1>
        <Tabs
          items={[
            { label: 'Week', value: 'week' },
            { label: 'Month', value: 'month' },
          ]}
          value={view}
          onChange={setView}
          variant="pill"
        />
      </div>

      {view === 'month' ? (
        <Card variant="bordered" padding="lg">
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Calendar size={48} className="mb-4 text-text-secondary" />
            <p className="text-lg font-medium text-text-primary">
              Month View Coming Soon
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              Switch to Week view to see your schedule.
            </p>
          </div>
        </Card>
      ) : (
        <div className="flex flex-col gap-6 xl:flex-row">
          {/* Calendar grid */}
          <div className="flex-1 overflow-hidden">
            {/* Week navigation */}
            <div className="mb-4 flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                icon={ChevronLeft}
                onClick={() => setWeekOffset((p) => p - 1)}
              >
                Prev
              </Button>
              <span className="text-sm font-medium text-text-primary">
                {formatShortDate(weekDates[0])} -{' '}
                {formatShortDate(weekDates[6])},{' '}
                {weekDates[0].getFullYear()}
              </span>
              <Button
                variant="ghost"
                size="sm"
                iconRight={ChevronRight}
                onClick={() => setWeekOffset((p) => p + 1)}
              >
                Next
              </Button>
            </div>

            <Card variant="bordered" padding="none" className="overflow-x-auto">
              <div className="min-w-[800px]">
                {/* Day headers */}
                <div className="grid grid-cols-[60px_repeat(7,1fr)] border-b border-border">
                  <div className="border-r border-border" />
                  {weekDates.map((d) => {
                    const isToday =
                      dateToStr(d) === '2026-03-10'
                    return (
                      <div
                        key={dateToStr(d)}
                        className={cn(
                          'border-r border-border px-2 py-3 text-center last:border-r-0',
                          isToday && 'bg-primary-50'
                        )}
                      >
                        <div className="text-xs font-medium uppercase text-text-secondary">
                          {formatDayName(d)}
                        </div>
                        <div
                          className={cn(
                            'mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold',
                            isToday
                              ? 'bg-primary-500 text-white'
                              : 'text-text-primary'
                          )}
                        >
                          {d.getDate()}
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* Time grid */}
                <div className="relative grid grid-cols-[60px_repeat(7,1fr)]">
                  {/* Time labels */}
                  <div className="border-r border-border">
                    {HOURS.map((hour) => (
                      <div
                        key={hour}
                        className="flex h-14 items-start justify-end border-b border-border pr-2 pt-0.5"
                      >
                        <span className="text-[10px] text-text-secondary">
                          {formatHour(hour)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Day columns */}
                  {weekDates.map((d) => {
                    const dateStr = dateToStr(d)
                    const dayEvents = eventsForDay(dateStr)
                    const isToday = dateStr === '2026-03-10'

                    return (
                      <div
                        key={dateStr}
                        className={cn(
                          'relative border-r border-border last:border-r-0',
                          isToday && 'bg-primary-50/30'
                        )}
                      >
                        {/* Hour lines */}
                        {HOURS.map((hour) => (
                          <div
                            key={hour}
                            className="h-14 border-b border-border"
                          />
                        ))}

                        {/* Event blocks */}
                        {dayEvents.map((evt) => {
                          const startMin = timeToMinutes(evt.startTime)
                          const endMin = timeToMinutes(evt.endTime)
                          const topPct =
                            ((startMin - gridStartMinutes) / gridRange) *
                            100
                          const heightPct =
                            ((endMin - startMin) / gridRange) * 100

                          return (
                            <div
                              key={evt.id}
                              className="absolute inset-x-1 overflow-hidden rounded-md border border-white/30 px-1.5 py-1 text-white shadow-sm"
                              style={{
                                top: `${topPct}%`,
                                height: `${heightPct}%`,
                                backgroundColor: evt.color,
                                minHeight: 28,
                              }}
                            >
                              <p className="truncate text-[10px] font-semibold leading-tight">
                                {evt.title}
                              </p>
                              <p className="mt-0.5 text-[9px] opacity-90">
                                {evt.startTime} - {evt.endTime}
                              </p>
                              <div className="mt-1 flex gap-0.5">
                                {evt.installerIds.map((iid) => {
                                  const inst = getInstallerById(iid)
                                  if (!inst) return null
                                  return (
                                    <span
                                      key={iid}
                                      className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/30 text-[8px] font-bold"
                                    >
                                      {inst.name
                                        .split(' ')
                                        .map((n) => n[0])
                                        .join('')}
                                    </span>
                                  )
                                })}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    )
                  })}
                </div>
              </div>
            </Card>
          </div>

          {/* Right panel: Unassigned Jobs */}
          <div className="w-full xl:w-80">
            <Card variant="bordered" padding="none">
              <div className="border-b border-border px-4 py-3">
                <h2 className="text-sm font-semibold text-text-primary">
                  Unassigned Jobs
                </h2>
                <p className="mt-0.5 text-xs text-text-secondary">
                  {unassignedOrders.length} jobs need assignment
                </p>
              </div>
              <div className="divide-y divide-border">
                {unassignedOrders.length === 0 ? (
                  <div className="px-4 py-8 text-center text-sm text-text-secondary">
                    All jobs are assigned
                  </div>
                ) : (
                  unassignedOrders.map((order) => (
                    <div key={order.id} className="space-y-2 px-4 py-3">
                      <p className="text-sm font-medium text-text-primary">
                        {order.jobName}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-text-secondary">
                        <MapPin size={12} />
                        <span className="truncate">
                          {order.client.address}, {order.client.city}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-text-secondary">
                        <Shield size={12} />
                        <span>Rank required: --</span>
                      </div>
                      <StatusBadge status={order.status} />
                      <Button
                        variant="outline"
                        size="sm"
                        icon={UserPlus}
                        className="mt-1 w-full"
                      >
                        Assign
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
