import ProductImage from '@/components/ProductImage'

// A product's photo when it has one, otherwise its drawn illustration.
export default function ProductPicture({ product, className = '' }) {
  if (!product.image) return <ProductImage kind={product.art} className={className} />
  return <img src={`/images/${product.image}`} alt={product.title} className={`${className} rounded-lg object-cover`} />
}
