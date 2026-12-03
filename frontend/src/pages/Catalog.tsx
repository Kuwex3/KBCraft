import PageTitle from '../components/PageTitle'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import './Catalog.css'

export default function Catalog() {
  return (
    <section className="catalog">
      <PageTitle>Ассортимент</PageTitle>

      <div className="catalog__grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}