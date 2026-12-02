import { useState } from 'react'
import * as Tabs from '@radix-ui/react-tabs'
import PageHeader from '@/components/PageHeader'
import { ProductCard } from '@/components/Cards'
import { products, productCategories } from '@/lib/products'
import { useSeo } from '@/lib/useSeo'

const tabs = ['All', ...productCategories.map((c) => c.name)]
const trigger =
  'shrink-0 rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 data-[state=active]:border-navy-900 data-[state=active]:bg-navy-900 data-[state=active]:text-white dark:border-white/20 dark:text-slate-300 dark:data-[state=active]:border-blueprint dark:data-[state=active]:bg-blueprint dark:data-[state=active]:text-navy-950'

export default function Products() {
  useSeo('Products', 'Variable speed drives and dry-type transformers for industrial applications.')
  const [tab, setTab] = useState('All')
  const list = tab === 'All' ? products.all : products.all.filter((p) => p.category === tab)
  return (
    <>
      <PageHeader eyebrow="Products" title="Variable speed drives and transformers">
        Variable speed drives and dry-type transformers for industrial applications.
      </PageHeader>
      <div className="container-page py-8 sm:py-12">
        <Tabs.Root value={tab} onValueChange={setTab}>
          <Tabs.List aria-label="Product categories" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
            {tabs.map((t) => <Tabs.Trigger key={t} value={t} className={trigger}>{t}</Tabs.Trigger>)}
          </Tabs.List>
        </Tabs.Root>

        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8">
          {list.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
        {list.length === 0 && <p className="mt-6 text-slate-500">No products in this category yet.</p>}
      </div>
    </>
  )
}
