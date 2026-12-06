import { ProductCard } from '@/components/Cards'
import SectionHeading from '@/components/SectionHeading'
import { products } from '@/lib/products'

export default function FeaturedProducts({ eyebrow, title }) {
  if (products.home.length === 0) return null
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading eyebrow={eyebrow} title={title} to="/products" linkLabel="All products →" />
        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-3">
          {products.home.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </div>
    </section>
  )
}
