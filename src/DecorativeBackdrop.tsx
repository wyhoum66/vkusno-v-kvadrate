import branch from './assets/decor/branch.webp'
import berries from './assets/decor/berries.webp'
import beans from './assets/decor/beans.webp'
import arches from './assets/decor/arches.webp'
import shapes from './assets/decor/olive-shapes.webp'
import circle from './assets/decor/circle-line.webp'
import './decor.css'

const artwork = { branch, berries, beans, arches, shapes, circle }

const compositions = {
  intro: ['branch', 'beans'],
  about: ['berries', 'arches'],
  story: ['arches', 'shapes'],
  paper: ['berries', 'shapes'],
  visit: ['circle', 'beans'],
  footer: ['branch'],
  menu: ['berries', 'arches', 'beans'],
  'menu-category': ['berries', 'arches', 'beans'],
} satisfies Record<string, (keyof typeof artwork)[]>

export function DecorativeBackdrop({ variant }: { variant: keyof typeof compositions }) {
  return (
    <div className={'decorative-backdrop decorative-backdrop--' + variant} aria-hidden="true">
      {compositions[variant].map(piece => (
        <img className="decorative-backdrop__piece" data-piece={piece} src={artwork[piece]} alt="" loading="lazy" decoding="async" key={piece} />
      ))}
    </div>
  )
}
