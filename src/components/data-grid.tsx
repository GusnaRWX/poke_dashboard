import { Table as TableType } from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "./ui/table";
import { flexRender } from "@tanstack/react-table";
import { DataGridPagination } from "./data-grid-pagination";

interface DataGridProps<TData> {
  table: TableType<TData>;
  columnsLength: number;
  isLoading: boolean;
  isError: boolean
}

export const DataGrid = <TData,>({
  table,
  columnsLength,
  isLoading,
  isError
}: DataGridProps<TData>) => {
  return (
    <>
     <div className="rounded-md border">
      <Table>
      {/* Head of data grid */}
      <TableHeader>
        {
          table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {
                headerGroup.headers.map((header) => (
                  <TableHead key={header.id} colSpan={header.colSpan}>
                    {
                      header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())
                    }
                  </TableHead>
                ))
              }
            </TableRow>
          ))
        }
      </TableHeader>
      {/* body of data grid */}
      <TableBody>
        {isLoading ? (
          // used if the fetching data is pending or procces getter on server
          <TableRow>
            <TableCell colSpan={columnsLength} className="h-24 text-center">
              Loading...
            </TableCell>
          </TableRow>
        ) : isError ? (
          // used if data fetching error on server
          <TableRow>
            <TableCell
             colSpan={columnsLength}
             className="text-danger-500 h-24 text-center"
            >
              Failed to load data
            </TableCell>
          </TableRow>
        ) : table.getRowModel().rows.length > 0 ? (
          table.getRowModel().rows.map((row) => (
            // used if data ready to render
            <TableRow key={row.id}>
              {
                row.getVisibleCells().map((cell) => {
                  console.log(cell)
                  return (
                    <TableCell key={cell.id}>
                    {
                      flexRender(cell.column.columnDef.cell, cell.getContext())
                    }
                  </TableCell>
                  )
                }
               )
              }
            </TableRow>
          ))
        ):(
          // used if data length is zero
          <TableRow>
            <TableCell colSpan={columnsLength} className="h-24 text-center">
              Data not found
            </TableCell>
          </TableRow>
        )}
      </TableBody>
      </Table>
     </div>
     <DataGridPagination table={table}/>
    </>
  )
}