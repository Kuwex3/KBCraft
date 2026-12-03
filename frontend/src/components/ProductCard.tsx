import type { Product } from '../types/product'
import './ProductCard.css'

interface ProductCardProps {
  product: Product
}

const formatPrice = (value: number) =>
  new Intl.NumberFormat('ru-RU').format(value) + ' ₽'

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <img className="product-card__image" src={product.image} alt={product.name} />
      </div>
      <h3 className="product-card__name">{product.name}</h3>
      <p className="product-card__price">от {formatPrice(product.price)}</p>
      <button className="product-card__button" type="button">
        Купить
      </button>
    </article>
  )
}