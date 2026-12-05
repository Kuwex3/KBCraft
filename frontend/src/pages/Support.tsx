import { useState, type ChangeEvent, type FormEvent } from 'react'
import PageTitle from '../components/PageTitle'
import './Support.css'

interface SupportFormValues {
  name: string
  contact: string
  message: string
}

const emptyForm: SupportFormValues = { name: '', contact: '', message: '' }

export default function Support() {
  const [form, setForm] = useState<SupportFormValues>(emptyForm)

  const isValid = Object.values(form).every((value) => value.trim() !== '')

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isValid) return

    alert('скоро ответим))')
    setForm(emptyForm)
  }

  return (
    <section className="support">
      <div className="support__head">
        <PageTitle compact>Поддержка</PageTitle>
      </div>

      <hr className="support__divider" />

      <form className="support__form" onSubmit={handleSubmit}>
        <h2 className="support__title">Задать вопрос</h2>
        <p className="support__subtitle">или попросить уведомить о поступлении товара</p>

        <div className="support__row">
          <div className="support__field">
            <label className="support__label" htmlFor="support-name">
              Ваше имя
            </label>
            <input
              id="support-name"
              className="support__input"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Иван Иванов"
              autoComplete="name"
              required
            />
          </div>

          <div className="support__field">
            <label className="support__label" htmlFor="support-contact">
              Способ связи
            </label>
            <input
              id="support-contact"
              className="support__input"
              type="text"
              name="contact"
              value={form.contact}
              onChange={handleChange}
              placeholder="Почта, VK, Telegram"
              required
            />
          </div>
        </div>

        <div className="support__field">
          <label className="support__label" htmlFor="support-message">
            Сообщение
          </label>
          <textarea
            id="support-message"
            className="support__input support__input--textarea"
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            required
          />
        </div>

        <button type="submit" className="support__submit" disabled={!isValid}>
          Отправить →
        </button>
      </form>
    </section>
  )
}