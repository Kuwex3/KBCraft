import ReviewCard from '../components/ReviewCard'
import { reviews } from '../data/reviews'
import './Reviews.css'

export default function Reviews() {
  return (
    <section className="reviews">
      <h1 className="reviews__title">Отзывы покупателей</h1>

      <div className="reviews__grid">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </section>
  )
}