import PageTitle from '../components/PageTitle'
import ReviewCard from '../components/ReviewCard'
import { reviews } from '../data/reviews'
import './Reviews.css'

export default function Reviews() {
  return (
    <section className="reviews">
      <PageTitle>Отзывы покупателей</PageTitle>

      <div className="reviews__grid">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </section>
  )
}