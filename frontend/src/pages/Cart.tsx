import { Link } from 'react-router-dom'
import CartItemRow from '../components/CartItemRow'
import PageTitle from '../components/PageTitle'
import { useCart } from '../hooks/useCart'
import { formatPrice } from '../utils/formatPrice'
import './Cart.css'

export default function Cart() {
  const { items, total, removeItem } = useCart()

  if (items.length === 0) {
    return (
      <section className="cart cart--empty">
        <PageTitle compact>Корзина</PageTitle>
        <p className="cart__empty-text">В корзине пока ничего нет.</p>
        <Link to="/catalog" className="cart__empty-link">
          Перейти в каталог
        </Link>
      </section>
    )
  }

  return (
    <section className="cart">
      <PageTitle compact>Корзина</PageTitle>

      <ul className="cart__list">
        {items.map((item) => (
          <li key={item.uid}>
            <CartItemRow item={item} onRemove={() => removeItem(item.uid)} />
          </li>
        ))}
      </ul>

      <div className="cart__summary">
        <p className="cart__total">Итого: {formatPrice(total)}</p>
        <button type="button" className="cart__pay">
          Оплатить
        </button>
      </div>
    </section>
  )
}