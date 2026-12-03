import type { FaqItem } from '../types/faq'
import './FaqCard.css'

interface FaqCardProps {
  item: FaqItem
}

export default function FaqCard({ item }: FaqCardProps) {
  return (
    <article className="faq-card">
      <h2 className="faq-card__question">{item.question}</h2>
      <p className="faq-card__answer">{item.answer}</p>
    </article>
  )
}