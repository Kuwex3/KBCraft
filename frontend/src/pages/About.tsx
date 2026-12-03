import PageTitle from '../components/PageTitle'
import './About.css'

export default function About() {
  return (
    <section className="about">
      <PageTitle compact>О нас</PageTitle>

      <div className="about__box">
        <p className="about__text">KbCraft — магазин кастомных механических клавиатур</p>
        <p className="about__text">
          Мы предоставляем возможность по доступной цене получить качественную клавиатуру с
          индивидуальной конфигурацией
        </p>
        <p className="about__text">
          Каждая собранная и доработанная нами клавиатура полностью проверяется, что исключает
          возможность любого брака и наличия некачественных компонентов
        </p>
      </div>

      <img
        className="about__image"
        src="/images/hero-keyboard.png"
        alt="Кастомная механическая клавиатура"
      />
    </section>
  )
}