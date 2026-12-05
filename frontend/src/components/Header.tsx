import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import './Header.css'

const leftLinks = [
  { to: '/catalog', label: 'Каталог' },
  { to: '/custom', label: 'Сделай сам' },
  { to: '/partners', label: 'Партнёры' },
  { to: '/about', label: 'О нас' },
]

const rightLinks = [
  { to: '/contacts', label: 'Контакты' },
  { to: '/support', label: 'Поддержка' },
  { to: '/faq', label: 'FAQ' },
  { to: '/reviews', label: 'Отзывы' },
]

const allLinks = [...leftLinks, ...rightLinks]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { count } = useCart()

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="header">
      <nav className="header__nav header__nav--left">
        {leftLinks.map((link) => (
          <NavLink key={link.to} to={link.to} className="header__link">
            {link.label}
          </NavLink>
        ))}
      </nav>

      <Link to="/" className="header__logo" onClick={closeMenu}>
        KBCRAFT
      </Link>

      <div className="header__right">
        <nav className="header__nav">
          {rightLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className="header__link">
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/cart"
          className="header__cart"
          aria-label={`Корзина, товаров: ${count}`}
          onClick={closeMenu}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          {count > 0 && <span className="header__cart-count">{count > 99 ? '99+' : count}</span>}
        </Link>

        <button
          type="button"
          className={`header__burger${isOpen ? ' header__burger--open' : ''}`}
          aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {isOpen && (
        <nav className="header__mobile">
          {allLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className="header__link" onClick={closeMenu}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}