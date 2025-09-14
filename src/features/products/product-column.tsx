import { ColumnDef } from "@tanstack/table-core";
import { ProductItemData } from "@/types/features/products.type";
import { DataGridColumnHeader } from "@/components/data-grid-column-header";
import { ProductRowAction } from "./product-row-actions";

export const productColumns: ColumnDef<ProductItemData>[] = [
  {
    accessorKey: 'title',
    header: ({ column }) => (
      <DataGridColumnHeader column={column} title="Title"/>
    ),
    cell: ({row}) => {
      return <span title={row.getValue('title')} className="truncate w-40 block">{row.getValue('title')}</span>
    }
  },
  {
    accessorKey: 'price',
    header: ({column}) => (
      <DataGridColumnHeader column={column} title="Price"/>
    ),
    cell: ({row}) => {
      return <span>$ {row.getValue('price')}</span>
    }
  },
  {
    accessorKey: 'description',
    header: ({column}) => (
      <DataGridColumnHeader column={column} title="Description"/>
    ),
    enableHiding: false,
    enableSorting: false,
    cell: ({row}) => {
      return <span title={row.getValue('description')} className="truncate w-52 block">{row.getValue('description')}</span>
    }
  },
  {
    accessorKey: 'image',
    header: ({ column }) => (
      <DataGridColumnHeader column={column} title="Image"/>
    ),
    enableHiding: false,
    enableSorting: false,
    cell: ({row}) => {
      const imageUrl = row.original.image;

      return (
        <div className="h-12 w-20 rounded-md border border-gray-200 bg-cover bg-center" style={{
          backgroundImage: `url(${imageUrl})`
        }}/>
      )
    }
  },
  {
    accessorKey: 'rate',
    header: ({ column }) => (
      <DataGridColumnHeader column={column} title="Rate"/>
    ),
    enableSorting: false,
    cell: ({row}) => {
      const rating = row.original.rating;
      return <span>{rating.rate}</span>
    }
  },
  {
    accessorKey: 'count',
    header: ({ column }) => (
      <DataGridColumnHeader column={column} title="Count"/>
    ),
    enableSorting: false,
    cell: ({row}) => {
      const rating = row.original.rating;
      return <span>{rating.count}</span>
    }
  },
  {
    id: 'actions',
    header: ({ column }) => (
      <DataGridColumnHeader column={column} title='Actions' />
    ),
    cell: ({row}) => <ProductRowAction row={row}/>
  }
]