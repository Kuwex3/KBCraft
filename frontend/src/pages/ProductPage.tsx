import { useParams } from 'react-router-dom'
import AddToCartButton from '../components/AddToCartButton'
import { products } from '../data/products'
import { productToCartItem } from '../utils/cartItems'
import { formatPrice } from '../utils/formatPrice'
import NotFound from './NotFound'
import './ProductPage.css'

export default function ProductPage() {
  const { id } = useParams()
  const product = products.find((item) => item.id === Number(id))

  if (!product) {
    return <NotFound title="Товар не найден" />
  }

  return (
    <section className="product-page">
      <div className="product-page__layout">
        <div className="product-page__image-box">
          <img className="product-page__image" src={product.image} alt={product.name} />
        </div>

        <h1 className="product-page__title">{product.name}</h1>
        <p className="product-page__price">{formatPrice(product.price)}</p>
        <p className="product-page__description">{product.description}</p>

        <AddToCartButton
          className="product-page__button"
          label="Добавить в корзину"
          item={productToCartItem(product)}
        />
      </div>
    </section>
  )
}