import { StrictMode, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router'
import '@fontsource-variable/geologica/wght.css'
import { AboutPage } from './AboutPage'
import { Header } from './Header'
import { HomePage } from './HomePage'
import { HomeFooter } from './HomeContacts'
import { MenuCategoryPage, MenuPage } from './MenuPage'
import { menuGroups } from './menuData'
import './styles.css'

function SiteLayout() {
  const { pathname: routePath } = useLocation()
  const pathname = routePath.replace(/\/+$/, '') || '/'
  const onHome = pathname === '/'

  useLayoutEffect(() => {
    const category = menuGroups.find(group => pathname === '/menu/' + group.id)
    const pageTitle = pathname === '/about' ? 'О кофейне' : category?.name ?? 'Меню'
    document.title = onHome
      ? 'Вкусно в квадрате — кофейня в Оренбурге'
      : pageTitle + ' — Вкусно в квадрате'
    const target = document.getElementById(window.location.hash.slice(1))
    if (target) {
      target.scrollIntoView({ behavior: 'instant' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, onHome])

  return (
    <>
      <a className="skip-link" href="#main">К основному содержимому</a>
      <Header onHome={onHome} />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      {onHome && <HomeFooter />}
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/menu/:categoryId" element={<MenuCategoryPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
