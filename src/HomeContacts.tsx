import { CafeMap } from './CafeMap'
import { DecorativeBackdrop } from './DecorativeBackdrop'
import { maxChannel, MessengerIcon } from './MessengerIcon'
import exterior from './assets/home/exterior.webp'

const address = 'Оренбург, ул. Ильи Глазунова, 3/1'
const hours = 'Ежедневно, 08:00–21:00'
const phone = '+7 (901) 081-29-17'
const phoneHref = 'tel:+79010812917'
const email = 'hello.vkusno@example.com'

export function HomeVisit() {
  return (
    <section className="home-visit decorated-section" id="visit" aria-labelledby="visit-title">
      <DecorativeBackdrop variant="visit" />
      <div className="home-shell">
        <h2 className="home-display home-visit__title" id="visit-title">Как нас найти</h2>
        <div className="home-visit__layout">
          <div className="home-visit__details">
            <a className="home-text-link" href={phoneHref}>{phone}</a>
            <p>{hours}</p>
            <address>{address}</address>
          </div>
          <CafeMap />
          <img className="home-visit__photo" src={exterior} alt="Вход в кофейню «Вкусно в квадрате» со стороны улицы" width="1018" height="726" loading="lazy" decoding="async" />
        </div>
      </div>
    </section>
  )
}

export function HomeFooter() {
  return (
    <footer className="home-footer decorated-section" id="contacts" aria-label="Контакты кофейни">
      <DecorativeBackdrop variant="footer" />
      <div className="home-shell home-footer__layout">
        <div>
          <div className="home-intro__brand home-footer__brand" aria-hidden="true" />
          <p className="home-footer__name">Вкусно в квадрате</p>
          <address className="home-footer__address">
            <span>{address}</span>
            <span>{hours}</span>
          </address>
        </div>
        <div>
          <address className="home-footer__address">
            <a className="home-text-link" href={phoneHref}>{phone}</a>
            <a className="home-text-link" href={'mailto:' + email}>{email}</a>
          </address>
          <ul className="home-footer__messengers" aria-label="Мессенджеры">
            <li><span className="home-footer__social"><MessengerIcon name="whatsapp" />WhatsApp</span></li>
            <li>
              <a className="home-footer__social home-text-link" href={maxChannel} target="_blank" rel="noopener noreferrer" aria-label="Канал кофейни в МАКС">
                <MessengerIcon name="max" />МАКС
              </a>
            </li>
            <li><span className="home-footer__social"><MessengerIcon name="telegram" />Telegram</span></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
