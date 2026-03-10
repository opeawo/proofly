import { cn } from '@/lib/cn'
import { ReactNode } from 'react'

interface KanbanColumn<T> {
  id: string
  title: string
  color: string
  items: T[]
}

interface KanbanBoardProps<T> {
  columns: KanbanColumn<T>[]
  renderCard: (item: T) => ReactNode
  className?: string
}

export default function KanbanBoard<T extends { id: string }>({
  columns,
  renderCard,
  className,
}: KanbanBoardProps<T>) {
  return (
    <div className={cn('flex gap-4 overflow-x-auto pb-4 scrollbar-hide', className)}>
      {columns.map((column) => (
        <div key={column.id} className="flex-shrink-0 w-72">
          <div className="flex items-center gap-2 mb-3">
            <div className={cn('w-2 h-2 rounded-full', column.color)} />
            <h3 className="text-sm font-medium text-text-primary">{column.title}</h3>
            <span className="text-xs text-text-secondary bg-gray-100 px-1.5 py-0.5 rounded-full">
              {column.items.length}
            </span>
          </div>
          <div className="space-y-3">
            {column.items.map((item) => (
              <div key={item.id}>{renderCard(item)}</div>
            ))}
            {column.items.length === 0 && (
              <div className="border-2 border-dashed border-border rounded-card p-6 text-center">
                <p className="text-xs text-text-secondary">No items</p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
