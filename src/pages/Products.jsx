import { useState } from 'react'
import * as Tabs from '@radix-ui/react-tabs'
import PageHeader from '@/components/PageHeader'
import { ProductCard } from '@/components/Cards'
import { products, productCategories } from '@/lib/products'
import pages from '@/content/pages.json'

const text = pages.products
const tabs = ['All', ...productCategories.map((c) => c.name)]
const trigger =
  'shrink-0 rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 data-[state=active]:border-navy-900 data-[state=active]:bg-navy-900 data-[state=active]:text-white dark:border-white/20 dark:text-slate-300 dark:data-[state=active]:border-blueprint dark:data-[state=active]:bg-blueprint dark:data-[state=active]:text-navy-950'

export default function Products() {
  const [tab, setTab] = useState('All')
  const list = tab === 'All' ? products.all : products.all.filter((p) => p.category === tab)
  return (
    <>
      <PageHeader eyebrow={text.eyebrow} title={text.title}>
        {text.intro}
      </PageHeader>
      <div className="container-page section">
        <Tabs.Root value={tab} onValueChange={setTab}>
          <Tabs.List aria-label="Product categories" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
            {tabs.map((t) => <Tabs.Trigger key={t} value={t} className={trigger}>{t}</Tabs.Trigger>)}
          </Tabs.List>
        </Tabs.Root>

        <h2 className="sr-only">{text.listHeading}</h2>
        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-3">
          {list.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
        {list.length === 0 && <p className="mt-6 text-slate-500">No products in this category yet.</p>}
      </div>
    </>
  )
}
