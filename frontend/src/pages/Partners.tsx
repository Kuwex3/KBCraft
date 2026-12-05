import Divider from '../components/Divider'
import PageTitle from '../components/PageTitle'
import { partners } from '../data/partners'
import './Partners.css'

export default function Partners() {
  return (
    <section className="partners">
      <div className="partners__head">
        <PageTitle compact>Наши партнёры</PageTitle>
      </div>

      <Divider />

      <ul className="partners__list">
        {partners.map((partner) => (
          <li key={partner.id} className="partners__item">
            <img className="partners__logo" src={partner.logo} alt={partner.name} />
          </li>
        ))}
      </ul>

      <Divider />
    </section>
  )
}