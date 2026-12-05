import ContactCard from '../components/ContactCard'
import PageTitle from '../components/PageTitle'
import { contactLinks, contactPhone } from '../data/contacts'
import './Contacts.css'

export default function Contacts() {
  return (
    <section className="contacts">
      <div className="contacts__head">
        <PageTitle>Контакты</PageTitle>
      </div>

      <ul className="contacts__list">
        {contactLinks.map((link) => (
          <li key={link.id} className="contacts__item">
            <ContactCard link={link} />
          </li>
        ))}
      </ul>

      <a className="contacts__phone" href={contactPhone.href}>
        {contactPhone.display}
      </a>
    </section>
  )
}