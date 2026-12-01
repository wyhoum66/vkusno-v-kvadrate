import { copyFile, mkdir } from 'node:fs/promises'
import menuColumns from '../src/menu-groups.json' with { type: 'json' }

const dist = new URL('../dist/', import.meta.url)
const entry = new URL('index.html', dist)
const routes = ['about', 'menu', ...menuColumns.flat().map(({ id }) => 'menu/' + id)]

await Promise.all(routes.map(async route => {
  const directory = new URL(route + '/', dist)
  await mkdir(directory, { recursive: true })
  await copyFile(entry, new URL('index.html', directory))
}))
