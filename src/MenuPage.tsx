import { Link, Navigate, useLocation, useParams } from 'react-router'
import '@fontsource-variable/unbounded/wght.css'
import { DecorativeBackdrop } from './DecorativeBackdrop'
import { drinksMenu, mainMenu, menuColumns, menuGroups, type MenuCategory } from './menuData'
import './menu.css'

const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

export function MenuPage() {
  const { hash } = useLocation()
  const anchor = hash.slice(1)
  const oldGroup = menuGroups.find(group => group.id === anchor)
  const oldCategory = [...mainMenu, ...drinksMenu].find(category => category.id === anchor)

  if (oldGroup) return <Navigate to={'/menu/' + oldGroup.id} replace />
  if (oldCategory) return <Navigate to={'/menu/' + oldCategory.group + hash} replace />

  return (
    <div className="menu-page menu-page--index decorated-section">
      <DecorativeBackdrop variant="menu" />
      <h1 className="menu-intro__title">Меню</h1>
      <nav className="menu-index" aria-label="Категории меню">
        {menuColumns.map(column => (
          <ul className="menu-index__column" key={column[0].id}>
            {column.map(({ id, name }) => (
              <li key={id}><Link className="menu-index__link" to={'/menu/' + id}>{name}</Link></li>
            ))}
          </ul>
        ))}
      </nav>
    </div>
  )
}

export function MenuCategoryPage() {
  const { categoryId } = useParams()
  const group = menuGroups.find(item => item.id === categoryId)
  if (!group) return <Navigate to="/menu" replace />

  const drinks = menuColumns[1].some(item => item.id === group.id)
  const categories = (drinks ? drinksMenu : mainMenu).filter(category => category.group === group.id)

  return (
    <div className="menu-category-page decorated-section" data-menu-group={group.id}>
      <DecorativeBackdrop variant="menu-category" />
      <div className="menu-page">
        <Link className="menu-page__back home-text-link" to="/menu">← Все категории</Link>
        <h1 className="menu-group__title">{group.name}</h1>
        {categories.map(category => (
          <MenuCategorySection category={category} key={category.id} />
        ))}
      </div>
    </div>
  )
}

function MenuCategorySection({ category }: { category: MenuCategory }) {
  const isSubcategory = category.id !== category.group
  const DishTitle = isSubcategory ? 'h3' : 'h2'

  return (
    <div className="menu-category" id={isSubcategory ? category.id : undefined}>
      {isSubcategory && <h2 className="menu-category__title">{category.name}</h2>}
      <ul className="menu-cards">
        {category.dishes.map(({ name, price, volume, photo }) => (
          <li className="menu-card" key={name}>
            {photo ? (
              <div className="menu-card__media">
                <img
                  className="menu-card__photo"
                  src={photo.src}
                  width={photo.width}
                  height={photo.height}
                  style={{ objectPosition: 'center ' + (photo.positionY ?? 50) + '%' }}
                  alt=""
                  loading={category.id === 'breakfast' ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </div>
            ) : (
              <div className="menu-card__media menu-card__media--placeholder" aria-hidden="true" />
            )}
            <DishTitle className="menu-card__name">{name}</DishTitle>
            <p className="menu-card__price">{volume && <span>{volume} · </span>}{currency.format(price)}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
