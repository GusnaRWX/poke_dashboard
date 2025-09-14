'use client'
import { Layout } from "@/components/layout/layout"
import { ProductTable } from "@/features/products/product-table"

export default function Products() {
  return (
    <Layout
     breadcrumbs={[
      {
        name: 'Products',
        target: '/admin/products'
      }
     ]}
    >
      <section className="flex flex-1 flex-col gap-4 space-y-8 overflow-hidden p-8">
        <div className="flex items-center justify-between space-y-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Management Products
            </h2>
          </div>
        </div>
        <ProductTable />
      </section>
    </Layout>
  )
}