import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { maxChannel, MessengerIcon } from './MessengerIcon'

export function Header({ onHome }: { onHome: boolean }) {
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const home = onHome ? '#top' : '/'

  useEffect(() => {
    if (!menuOpen) return

    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenuOpen(false)
    }

    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [menuOpen])

  useLayoutEffect(() => {
    if (!onHome) return

    const header = headerRef.current
    const intro = document.getElementById('about')
    if (!header || !intro) return

    const updateBackground = () => {
      header.classList.toggle('site-header--over-content', intro.getBoundingClientRect().top <= header.offsetHeight / 2)
    }

    updateBackground()
    window.addEventListener('scroll', updateBackground, { passive: true })
    window.addEventListener('resize', updateBackground)

    return () => {
      window.removeEventListener('scroll', updateBackground)
      window.removeEventListener('resize', updateBackground)
      header.classList.remove('site-header--over-content')
    }
  }, [onHome])

  return (
    <header
      ref={headerRef}
      className={onHome ? 'site-header' : 'site-header site-header--solid'}
      data-menu-open={menuOpen}
      onKeyDown={event => {
        if (event.key !== 'Escape' || !menuOpen) return
        setMenuOpen(false)
        toggleRef.current?.focus()
      }}
    >
      <div className="site-header__inner">
        <Link className="site-header__brand" to={home} reloadDocument={onHome} aria-label="Вкусно в квадрате — главная" />

        <div className="site-header__mobile-controls">
          <button className="site-header__order" type="button" disabled>Заказать</button>
          <button
            ref={toggleRef}
            className="site-header__toggle"
            type="button"
            aria-controls="header-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Закрыть навигацию' : 'Открыть навигацию'}
            onClick={() => setMenuOpen(open => !open)}
          >
            <span aria-hidden="true" />
          </button>
        </div>

        <div className="site-header__navigation" id="header-navigation">
          <nav className="site-header__nav" aria-label="Основная навигация" onClick={() => setMenuOpen(false)}>
            <NavLink className="site-header__link" to={home} reloadDocument={onHome} end>Главная</NavLink>
            <NavLink className="site-header__link" to="/about">О кофейне</NavLink>
            <NavLink className="site-header__link" to="/menu">Меню</NavLink>
            <a className="site-header__link" href={onHome ? '#contacts' : import.meta.env.BASE_URL + '#contacts'}>Контакты</a>
          </nav>

          <div className="site-header__contacts">
            <div className="site-header__messengers" role="group" aria-label="Мессенджеры">
              <span className="site-header__messenger" role="img" aria-label="WhatsApp" title="Контакт WhatsApp не указан"><MessengerIcon name="whatsapp" /></span>
              <a className="site-header__messenger" href={maxChannel} target="_blank" rel="noopener noreferrer" aria-label="Канал кофейни в МАКС" title="Канал кофейни в МАКС"><MessengerIcon name="max" /></a>
              <span className="site-header__messenger" role="img" aria-label="Telegram" title="Контакт Telegram не указан"><MessengerIcon name="telegram" /></span>
            </div>
            <button className="site-header__order" type="button" disabled>Заказать</button>
          </div>
        </div>
      </div>
    </header>
  )
}
