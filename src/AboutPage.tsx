import { DecorativeBackdrop } from './DecorativeBackdrop'
import interior from './assets/home/interior-detail.webp'
import './about.css'

export function AboutPage() {
  return (
    <article className="about-page decorated-section" aria-labelledby="about-title">
      <DecorativeBackdrop variant="about" />
      <div className="home-shell">
        <div className="home-intro__brand about-page__brand" role="img" aria-label="Вкусно в квадрате" />
        <div className="about-page__story">
          <div className="about-page__copy">
            <h1 className="home-display" id="about-title">История кофейни</h1>
            <p>
              «Вкусно в квадрате» задумывалась как кофейня по соседству.
              Хотелось, чтобы утром сюда можно было зайти за кофе по пути,
              а в выходные — сесть за столик и позавтракать без спешки.
            </p>
            <p>
              Начали с простого меню: варили кофе, готовили каши и сырники.
              Со временем в меню появились горячие блюда, чтобы за столиком можно
              было остаться и на обед.
            </p>
          </div>
          <img
            className="about-page__photo"
            src={interior}
            alt="Деревянные столики и зелень в зале кофейни"
            width="426"
            height="741"
            decoding="async"
          />
        </div>
      </div>
    </article>
  )
}
