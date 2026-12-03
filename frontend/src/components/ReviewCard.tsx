import type { Review } from '../types/review'
import './ReviewCard.css'

interface ReviewCardProps {
  review: Review
}

const MAX_RATING = 5

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
})

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="review-card">
      <header className="review-card__header">
        <div className="review-card__avatar" aria-hidden="true">
          {review.author.charAt(0).toUpperCase()}
        </div>
        <div className="review-card__meta">
          <h3 className="review-card__author">{review.author}</h3>
          <time className="review-card__date" dateTime={review.date}>
            {dateFormatter.format(new Date(review.date))}
          </time>
        </div>
      </header>

      <div
        className="review-card__stars"
        role="img"
        aria-label={`Оценка ${review.rating} из ${MAX_RATING}`}
      >
        {Array.from({ length: MAX_RATING }, (_, index) => (
          <span
            key={index}
            className={
              index < review.rating
                ? 'review-card__star review-card__star--filled'
                : 'review-card__star'
            }
          >
            ★
          </span>
        ))}
      </div>

      <p className="review-card__text">{review.text}</p>
    </article>
  )
}