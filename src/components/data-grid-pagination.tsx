import { Table } from '@tanstack/react-table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from './ui/select'
import { Button } from './ui/button'
import {
  ChevronsLeft,
  ChevronLeft,
  ChevronsRight,
  ChevronRight
} from 'lucide-react'
import { getPaginationRange } from '@/lib/utils'

interface DataGridPaginationProps<TData> {
  table: Table<TData>
}

export const DataGridPagination = <TData,>({
  table
}: DataGridPaginationProps<TData>) => {
  const pageSize = table.getState().pagination.pageSize
  const pageIndex = table.getState().pagination.pageIndex
  const pageCount = table.getPageCount()
  const total = table.getFilteredRowModel().rows.length

  const from = total === 0 ? 0 : pageIndex * pageSize + 1
  const to = Math.min((pageIndex + 1) * pageSize, total)
  const pages = getPaginationRange(pageIndex, pageCount)

  return (
    <div className='flex items-center justify-between px-2'>
      {/* displaying from page to last page of total */}
      <div className='text-muted-foreground flex-1 text-sm'>
        displaying {from} - {to} of {total} total.
      </div>

      <div className='flex items-center space-x-6 lg:space-x-8'>
        {/* select input for rows per page */}
        <div className='flex items-center space-x-2'>
          <p className='text-sm font-medium'>Rows per page</p>
          <Select
           value={`${table.getState().pagination.pageSize}`}
           onValueChange={(value) => {
            table.setPageSize(Number(value))
           }}
          >
            <SelectTrigger className='h-8 w-[70px]'>
              <SelectValue />
            </SelectTrigger>
            <SelectContent side='top'>
              {
                [10, 20, 25, 30, 40, 50].map((size) => (
                  <SelectItem key={size} value={`${size}`}>
                    {size}
                  </SelectItem>
                ))
              }
            </SelectContent>
          </Select>
        </div>

        {/* Pagination button */}
        <div className='flex items-center space-x-1'>
          <Button
           variant={'outline'}
           className='h-8 w-8 p-0'
           onClick={() => table.setPageIndex(0)}
           disabled={!table.getCanPreviousPage()}
          >
            <span className='sr-only'>go to main page</span>
            <ChevronsLeft />
          </Button>
          <Button
           variant={'outline'}
           className='h-8 w-8 p-0'
           onClick={() => table.previousPage()}
           disabled={!table.getCanPreviousPage()}
          >
            <span className='sr-only'>go to prev page</span>
            <ChevronLeft />
          </Button>

          {
            pages.map((page, idx) => typeof page === 'number' ? (
              <Button
               key={idx}
               variant={page === pageIndex ? 'default' : 'outline'}
               size={'icon'}
               className='size-8'
               onClick={() => table.setPageIndex(page)}
              >
                {page + 1}
              </Button>
            ) : (
              <span key={idx} className='px-2 text-sm text-muted-foreground'>
                ...
              </span>
            ))
          }

          <Button
           variant={'outline'}
           className='h-8 w-8 p-0'
           onClick={() => table.nextPage()}
           disabled={!table.getCanNextPage()}
          >
            <span className='sr-only'>go to next page</span>
            <ChevronRight />
          </Button>
          <Button
           variant={'outline'}
           className='h-8 w-8 p-0'
           onClick={() => table.setPageIndex(pageCount - 1)}
           disabled={!table.getCanNextPage()}
          >
            <span className='sr-only'>go to last page</span>
            <ChevronsRight />
          </Button>
        </div>
      </div>
    </div>
  )
}