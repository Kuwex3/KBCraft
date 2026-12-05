import type { ContactLink } from '../types/contact'
import './ContactCard.css'

interface ContactCardProps {
  link: ContactLink
}

export default function ContactCard({ link }: ContactCardProps) {
  const isWebLink = link.href.startsWith('http')

  return (
    <a
      className="contact-card"
      href={link.href}
      target={isWebLink ? '_blank' : undefined}
      rel={isWebLink ? 'noopener noreferrer' : undefined}
    >
      <span className="contact-card__image-box">
        <img className="contact-card__image" src={link.image} alt="" />
      </span>
      <span className="contact-card__label">{link.label}</span>
    </a>
  )
}