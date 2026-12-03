import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import './Home.css'

const FEATURED_COUNT = 8

export default function Home() {
  const featured = products.slice(0, FEATURED_COUNT)

  return (
    <div className="home">
      <section className="hero">
        <div className="hero__box">
          <h1 className="hero__title">Девайсы для рабочего места, подобранные под вас</h1>
          <p className="hero__text">
            Поможем собрать рабочее место под ваш сценарий: подберём подходящие девайсы,
            покажем их в шоуруме или удалённо, проверим перед отправкой и поддержим после покупки.
          </p>
        </div>
        <img className="hero__image" src="/images/hero-keyboard.png" alt="Механическая клавиатура" />
      </section>

      <section className="showcase">
        <h2 className="showcase__title">Продаём лучшие девайсы для вашего рабочего и игрового места!</h2>

        <div className="showcase__grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <Link to="/catalog" className="showcase__more">
          Смотреть весь каталог →
        </Link>
      </section>
    </div>
  )
}