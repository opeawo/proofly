import React, { useState } from 'react'
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react'
import { cn } from '@/lib/cn'

interface Column<T> {
  key: string
  header: string
  render?: (item: T, index: number) => React.ReactNode
  sortable?: boolean
  className?: string
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  onRowClick?: (item: T, index: number) => void
  emptyMessage?: string
  className?: string
}

type SortDirection = 'asc' | 'desc' | null

function DataTable<T extends Record<string, any>>({
  columns,
  data,
  onRowClick,
  emptyMessage = 'No data available',
  className,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<SortDirection>(null)

  const handleSort = (key: string) => {
    if (sortKey === key) {
      if (sortDirection === 'asc') {
        setSortDirection('desc')
      } else if (sortDirection === 'desc') {
        setSortKey(null)
        setSortDirection(null)
      }
    } else {
      setSortKey(key)
      setSortDirection('asc')
    }
  }

  const sortedData = React.useMemo(() => {
    if (!sortKey || !sortDirection) return data

    return [...data].sort((a, b) => {
      const aVal = a[sortKey]
      const bVal = b[sortKey]

      if (aVal == null && bVal == null) return 0
      if (aVal == null) return 1
      if (bVal == null) return -1

      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDirection === 'asc'
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal)
      }

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal
      }

      return 0
    })
  }, [data, sortKey, sortDirection])

  const getCellValue = (item: T, column: Column<T>, index: number) => {
    if (column.render) {
      return column.render(item, index)
    }
    const value = item[column.key]
    if (value == null) return '-'
    return String(value)
  }

  if (data.length === 0) {
    return (
      <div className="py-12 text-center text-sm text-text-secondary">
        {emptyMessage}
      </div>
    )
  }

  return (
    <div className={cn('w-full', className)}>
      {/* Desktop Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={cn(
                    'px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary',
                    column.sortable && 'cursor-pointer select-none',
                    column.className
                  )}
                  onClick={
                    column.sortable
                      ? () => handleSort(column.key)
                      : undefined
                  }
                >
                  <div className="flex items-center gap-1">
                    {column.header}
                    {column.sortable && (
                      <span className="inline-flex text-gray-400">
                        {sortKey === column.key ? (
                          sortDirection === 'asc' ? (
                            <ArrowUp size={14} />
                          ) : (
                            <ArrowDown size={14} />
                          )
                        ) : (
                          <ArrowUpDown size={14} />
                        )}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((item, rowIndex) => (
              <tr
                key={rowIndex}
                onClick={
                  onRowClick
                    ? () => onRowClick(item, rowIndex)
                    : undefined
                }
                className={cn(
                  'border-b border-border transition-colors hover:bg-gray-50',
                  onRowClick && 'cursor-pointer'
                )}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn(
                      'px-4 py-3 text-sm text-text-primary',
                      column.className
                    )}
                  >
                    {getCellValue(item, column, rowIndex)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="space-y-3 md:hidden">
        {sortedData.map((item, rowIndex) => (
          <div
            key={rowIndex}
            onClick={
              onRowClick
                ? () => onRowClick(item, rowIndex)
                : undefined
            }
            className={cn(
              'rounded-card border border-border bg-white p-4',
              onRowClick && 'cursor-pointer active:bg-gray-50'
            )}
          >
            {columns.map((column) => (
              <div
                key={column.key}
                className="flex items-center justify-between py-1.5"
              >
                <span className="text-xs font-medium uppercase text-text-secondary">
                  {column.header}
                </span>
                <span className="text-sm text-text-primary">
                  {getCellValue(item, column, rowIndex)}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export { DataTable }
export type { DataTableProps, Column }
