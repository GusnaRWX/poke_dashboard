import { Table } from "@tanstack/table-core";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { X, Plus } from "lucide-react";
import { DataGridViewOptions } from "@/components/data-grid-view-options";
import { useState } from "react";
import { ProductForm } from "./product-form";

interface ProductToolbarProps<TData> {
  table: Table<TData>
  search: string;
  setSearch: (value: string) => void;
}

export const ProductToolbar = <TData,>({
  table,
  search,
  setSearch
}: ProductToolbarProps<TData>) => {
  const isFiltered = table.getState().columnFilters.length > 0;
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center space-x-2">
        <Input
         placeholder="Search data product"
         value={search}
         onChange={(event) => setSearch(event.target.value)}
         className="h-8 w-[150px] lg:w-[250px]"
        />
        {
          (search || isFiltered) && (
            <Button
             variant={'ghost'}
             onClick={() => {
              setSearch('');
              table.resetColumnFilters();
             }}
             className="h-8 px-2 lg:px-3"
            >
              <X className="ml-2 h-4 w-4"/>
              Reset
            </Button>
          )
        }
      </div>
      <div className="flex gap-3">
        <DataGridViewOptions table={table} />
        <ProductForm
         onSubmit={() => {}}
         open={open}
         setOpen={setOpen}
         triggerLabel={
          (
            <>
             <Plus className='ml-2 h-4 w-4'/> Add new product
            </>
          ) as unknown as string
         }
        />
      </div>
    </div>
  )
}