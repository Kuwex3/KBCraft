import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__copy">©KBCraft 2026–2036</p>
      <Link to="/" className="footer__logo">
        KBCRAFT
      </Link>
    </footer>
  )
}