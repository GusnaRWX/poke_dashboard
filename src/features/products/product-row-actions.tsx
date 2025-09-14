import { Row } from '@tanstack/table-core';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
 } from '@/components/ui/dropdown-menu';
 import { Button } from '@/components/ui/button';
 import { Delete, MoreHorizontal, Pencil } from 'lucide-react';
import { ProductItemData } from '@/types/features/products.type';
import { ConfirmDialog } from '@/components/confirmation-dialog';
import { ProductForm } from './product-form';

 interface ProductRowActionProps<TData> {
  row: Row<TData>
 }

 export const ProductRowAction = <TData,>({
   row
  }: ProductRowActionProps<TData>) => {
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const original = row.original as ProductItemData

    const onDelete = () => {
      setDeleteOpen(false)
    }

    return (
      <>
       <DropdownMenu>
        {/* dropdown trigger section */}
        <DropdownMenuTrigger asChild>
          <Button
           variant={'ghost'}
           className='data-[state=open]:bg-muted flex h-8 w-8 p-0'
          >
            <MoreHorizontal />
            <span className='sr-only'>Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        {/* dropdown content section */}
        <DropdownMenuContent align='end' className='w-[160px]'>
          {/* trigger for update product */}
          <DropdownMenuItem onClick={() => setEditOpen(true)}>
            <Pencil size={20} />
            <span>Edit</span>
          </DropdownMenuItem>
          {/* trigger for delete product */}
          <DropdownMenuItem onClick={() => setDeleteOpen(true)}>
            <Delete size={20} />
            <span>Delete</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
       </DropdownMenu>
       <ProductForm
        defaultValue={{
          id: row.getValue('id'),
          category: row.getValue('category'),
          description: row.getValue('description'),
          image: row.getValue('image'),
          price: row.getValue('price'),
          title: row.getValue('title')
        }}
        onSubmit={() => {}}
        open={editOpen}
        setOpen={setEditOpen}
       />
       <ConfirmDialog
        title='Delete Product'
        description={`Are you sure to delete delete "${original.title}"`}
        open={deleteOpen}
        setOpen={setDeleteOpen}
        onConfirm={onDelete}
       />
      </>
    )
  }