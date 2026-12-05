import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import FormField from '../components/FormField'
import PageTitle from '../components/PageTitle'
import { paymentMethods } from '../data/payment'
import { useCart } from '../hooks/useCart'
import type { PaymentMethodId } from '../types/payment'
import { formatPrice } from '../utils/formatPrice'
import './Checkout.css'

interface RecipientForm {
  name: string
  contact: string
  address: string
}

const emptyForm: RecipientForm = { name: '', contact: '', address: '' }

export default function Checkout() {
  const { items, total } = useCart()
  const [form, setForm] = useState<RecipientForm>(emptyForm)
  const [method, setMethod] = useState<PaymentMethodId>('sbp')

  const isValid = Object.values(form).every((value) => value.trim() !== '')

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isValid) return

    alert('когда нибудь тут будет оплата')
  }

  if (items.length === 0) {
    return (
      <section className="checkout checkout--empty">
        <PageTitle compact>Оплата</PageTitle>
        <p className="checkout__empty-text">Оплачивать пока нечего: корзина пуста.</p>
        <Link to="/catalog" className="checkout__empty-link">
          Перейти в каталог
        </Link>
      </section>
    )
  }

  return (
    <section className="checkout">
      <PageTitle compact>Оплата</PageTitle>

      <form className="checkout__form" onSubmit={handleSubmit}>
        <section
          className="checkout__panel checkout__panel--recipient"
          aria-labelledby="recipient-title"
        >
          <h2 id="recipient-title" className="checkout__panel-title">
            Информация получателя:
          </h2>

          <div className="checkout__fields">
            <div className="checkout__row">
              <FormField
                id="checkout-name"
                name="name"
                label="Ваше имя"
                value={form.name}
                onChange={handleChange}
                placeholder="Иван Иванов"
                autoComplete="name"
              />
              <FormField
                id="checkout-contact"
                name="contact"
                label="Способ связи"
                value={form.contact}
                onChange={handleChange}
                placeholder="Почта, VK, Telegram"
              />
            </div>

            <FormField
              id="checkout-address"
              name="address"
              label="Адрес доставки"
              value={form.address}
              onChange={handleChange}
              autoComplete="street-address"
              multiline
            />
          </div>
        </section>

        <img className="checkout__image" src="/images/hero-keyboard.png" alt="" />

        <div className="checkout__panel checkout__panel--payment">
          <h2 id="payment-title" className="checkout__panel-title">
            Способ оплаты:
          </h2>

          <div className="checkout__methods" role="radiogroup" aria-labelledby="payment-title">
            {paymentMethods.map((item) => {
              const isSelected = item.id === method
              const className = isSelected
                ? 'checkout__method checkout__method--selected'
                : 'checkout__method'

              return (
                <label key={item.id} className={className}>
                  <input
                    className="checkout__radio"
                    type="radio"
                    name="payment"
                    value={item.id}
                    checked={isSelected}
                    onChange={() => setMethod(item.id)}
                  />
                  <span className="checkout__method-name">{item.label}</span>
                  <img className="checkout__method-logo" src={item.logo} alt="" />
                </label>
              )
            })}
          </div>
        </div>

        <div className="checkout__summary">
          <p className="checkout__total">Итого: {formatPrice(total)}</p>
          <button type="submit" className="checkout__pay" disabled={!isValid}>
            Оплатить
          </button>
          {!isValid && (
            <p className="checkout__hint">Заполните данные получателя, чтобы продолжить</p>
          )}
        </div>
      </form>
    </section>
  )
}