/* eslint-disable react-hooks/exhaustive-deps */


'use client'

import { useState, useEffect } from "react"
import {
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  PaginationState,
  SortingState,
  useReactTable
} from "@tanstack/react-table"
import { productColumns } from "./product-column"
import useStore from "@/store"
import { DataGrid } from "@/components/data-grid"
import { ProductToolbar } from "./product-toolbar"

export const ProductTable = () => {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [sorting, setSorting] = useState<SortingState>([]);
  const [search, setSearch] = useState('');
  const {
    loading,
    items,
   getProducts
  } = useStore((state) => state.product)

  console.log(items)

  useEffect(() => {
   getProducts()
  }, [])

  const table = useReactTable({
    data: items ?? [],
    columns: productColumns,
    pageCount: 10,
    state: {
      pagination,
      sorting
    },
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    manualPagination: true,
    manualSorting: true
  })

  return (
    <div className="space-y-4 bg-card p-8 rounded-lg">
      <ProductToolbar table={table} search={search} setSearch={setSearch}/>
      <DataGrid
       table={table}
       columnsLength={productColumns.length}
       isLoading={loading}
       isError={false}
      />
    </div>
  )
}