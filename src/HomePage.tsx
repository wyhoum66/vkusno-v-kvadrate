import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { Hero } from './Hero'
import { DecorativeBackdrop } from './DecorativeBackdrop'
import { HomeVisit } from './HomeContacts'
import { menuColumns } from './menuData'
import salmonBreakfast from './assets/menu/salmon-breakfast.webp'
import shrimpBruschetta from './assets/menu/shrimp-bruschetta.webp'
import syrniki from './assets/menu/syrniki.webp'
import tea from './assets/home/tea.webp'
import pastries from './assets/home/pastries.webp'
import takeawayCoffee from './assets/home/takeaway-coffee.webp'
import vegetableSoup from './assets/home/vegetable-soup.webp'
import redDesserts from './assets/home/red-desserts.webp'
import sandwich from './assets/home/sandwich.webp'
import creamSoup from './assets/home/cream-soup.webp'
import interior from './assets/home/story-interior.webp'
import './home.css'

const gallery = [
  { src: salmonBreakfast, alt: 'Завтрак с лососем' },
  { src: tea, alt: 'Чай в керамической чашке' },
  { src: pastries, alt: 'Выпечка на витрине' },
  { src: shrimpBruschetta, alt: 'Брускетта с креветками и яйцом пашот' },
  { src: takeawayCoffee, alt: 'Кофе с собой в фирменном стакане' },
  { src: vegetableSoup, alt: 'Овощной суп' },
  { src: redDesserts, alt: 'Десерты с красной глазурью' },
  { src: sandwich, alt: 'Сэндвич' },
  { src: syrniki, alt: 'Сырники' },
  { src: creamSoup, alt: 'Крем-суп' },
]

export function HomePage() {
  const galleryRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const viewport = galleryRef.current
    if (!viewport) return

    const observer = new IntersectionObserver(([entry]) => {
      viewport.classList.toggle('home-gallery--visible', entry.isIntersecting)
    })
    observer.observe(viewport)

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Hero />
      <section className="home-intro decorated-section" id="about" aria-label="О кофейне">
        <DecorativeBackdrop variant="intro" />
        <div className="home-intro__copy">
          <div className="home-intro__brand" aria-hidden="true" />
          <p>
            «Вкусно в квадрате» — кофейня в Оренбурге.
            На Ильи Глазунова можно позавтракать, заказать горячее
            или заглянуть на кофе с десертом.
          </p>
          <Link className="home-intro__more" to="/about">Узнать больше</Link>
        </div>

        <div className="home-gallery" ref={galleryRef} role="region" aria-label="Фотографии блюд и напитков" tabIndex={0}>
          <div className="home-gallery__track">
            {[false, true].map(copy => (
              <div className={copy ? 'home-gallery__group home-gallery__group--copy' : 'home-gallery__group'} key={String(copy)} aria-hidden={copy || undefined}>
                {gallery.map(({ src, alt }) => (
                  <img className="home-gallery__image" key={src} src={src} alt={alt} loading="lazy" decoding="async" />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-story decorated-section" aria-labelledby="story-title">
        <DecorativeBackdrop variant="story" />
        <div className="home-shell home-story__layout">
          <div className="home-story__copy">
            <h2 className="home-display home-story__title" id="story-title">Место, где начинаются ваши истории</h2>
            <p>Нам доверяют как важные события своей жизни, так и ежедневные встречи.</p>
          </div>
          <img className="home-story__photo" src={interior} alt="Столики у дивана в зале кофейни под тёплым светом" width="1141" height="950" loading="lazy" decoding="async" />
        </div>
      </section>

      <nav className="home-menu-section decorated-section" id="menus" aria-label="Меню кофейни">
        <DecorativeBackdrop variant="paper" />
        <div className="home-shell home-menu">
          {menuColumns.map((categories, index) => (
            <div className="home-menu__column" key={categories[0].id}>
              <Link className="home-display home-menu__link" to={index === 0 ? '/menu' : '/menu/coffee-tea'}>
                <span>{index === 0 ? 'Меню' : 'Барное меню'}</span>
              </Link>
              <ul className="home-menu__categories">
                {categories.map(({ id, name }) => (
                  <li key={id}><Link className="menu-index__link" to={'/menu/' + id}>{name}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      <HomeVisit />
    </>
  )
}
