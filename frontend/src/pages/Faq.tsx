import FaqCard from '../components/FaqCard'
import PageTitle from '../components/PageTitle'
import { faqItems } from '../data/faq'
import './Faq.css'

export default function Faq() {
  return (
    <section className="faq">
      <PageTitle>Часто задаваемые вопросы</PageTitle>

      <div className="faq__grid">
        {faqItems.map((item) => (
          <FaqCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}