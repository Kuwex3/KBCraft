import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import './NotFound.css'

interface NotFoundProps {
  title?: string
}

export default function NotFound({ title = 'Страница не найдена' }: NotFoundProps) {
  return (
    <section className="not-found">
      <PageTitle compact>{title}</PageTitle>
      <p className="not-found__text">Возможно, ссылка устарела или раздел ещё не готов.</p>
      <Link to="/catalog" className="not-found__link">
        Перейти в каталог
      </Link>
    </section>
  )
}