import { Link } from 'react-router-dom'
import type { CartItem } from '../types/cart'
import { formatPrice } from '../utils/formatPrice'
import './CartItemRow.css'

interface CartItemRowProps {
  item: CartItem
  onRemove: () => void
}

export default function CartItemRow({ item, onRemove }: CartItemRowProps) {
  const productLink = item.kind === 'product' && item.productId ? `/catalog/${item.productId}` : null

  return (
    <article className="cart-item">
      <div className="cart-item__image-box">
        <img className="cart-item__image" src={item.image} alt="" />
      </div>

      <div className="cart-item__info">
        <h2 className="cart-item__name">
          {productLink ? <Link to={productLink}>{item.name}</Link> : item.name}
        </h2>
        {item.description && <p className="cart-item__description">{item.description}</p>}
        <p className="cart-item__price">{formatPrice(item.price)}</p>
      </div>

      <button
        type="button"
        className="cart-item__remove"
        onClick={onRemove}
        aria-label={`Удалить «${item.name}» из корзины`}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M5 5l14 14M19 5L5 19" />
        </svg>
      </button>
    </article>
  )
}