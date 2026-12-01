import salmonBreakfast from './assets/menu/salmon-breakfast.webp'
import shrimpBruschetta from './assets/menu/shrimp-bruschetta.webp'
import syrniki from './assets/menu/syrniki.webp'
import menuColumns from './menu-groups.json'

export { menuColumns }

interface MenuDish {
  name: string
  price: number
  volume?: string
  photo?: {
    src: string
    width: number
    height: number
    positionY?: number
  }
}

export interface MenuCategory {
  id: string
  group: string
  name: string
  dishes: MenuDish[]
}

export const mainMenu: MenuCategory[] = [
  {
    id: 'breakfast',
    group: 'breakfasts',
    name: 'Завтрак',
    dishes: [
      {
        name: 'Завтрак с лососем',
        price: 690,
        photo: { src: salmonBreakfast, width: 569, height: 713, positionY: 57 },
      },
      { name: 'Завтрак с курицей', price: 490 },
      { name: 'Завтрак с креветкой', price: 590 },
    ],
  },
  {
    id: 'porridge',
    group: 'breakfasts',
    name: 'Каши',
    dishes: [
      { name: 'Рисовая (молочная)', price: 180 },
      { name: 'Манная без комочков', price: 180 },
      { name: 'Овсяная (молочная)', price: 190 },
    ],
  },
  {
    id: 'bruschetta',
    group: 'bruschetta-salads',
    name: 'Брускетты',
    dishes: [
      {
        name: 'С креветкой, гуакамоле и яйцом пашот',
        price: 590,
        photo: { src: shrimpBruschetta, width: 568, height: 724 },
      },
      { name: 'С лососем и гуакамоле', price: 570 },
    ],
  },
  {
    id: 'salads',
    group: 'bruschetta-salads',
    name: 'Салаты',
    dishes: [
      { name: 'Греческий с домашним сыром', price: 390 },
      { name: 'Цезарь с креветками', price: 590 },
      { name: 'Цезарь с курицей', price: 450 },
      { name: 'Цезарь с лососем', price: 590 },
    ],
  },
  {
    id: 'hot-dishes',
    group: 'hot-kids',
    name: 'Горячие блюда',
    dishes: [
      { name: 'Куриный суп', price: 270 },
      { name: 'Жареный рис с курицей', price: 430 },
      { name: 'Гречка с говяжьими щёчками', price: 590 },
      {
        name: 'Сырники',
        price: 380,
        photo: { src: syrniki, width: 565, height: 730, positionY: 100 },
      },
      { name: 'Драники с лососем', price: 590 },
    ],
  },
  {
    id: 'kids',
    group: 'hot-kids',
    name: 'Детское меню',
    dishes: [
      { name: 'Супчик', price: 220 },
      { name: 'Макарошки с сыром и сосисками', price: 290 },
      { name: 'Пюре с котлеткой', price: 330 },
      { name: 'Яичница с осьминожкой', price: 270 },
    ],
  },
]

export const menuGroups = menuColumns.flat()

export const drinksMenu: MenuCategory[] = [
  {
    id: 'classic-coffee',
    group: 'coffee-tea',
    name: 'Классика',
    dishes: [
      { name: 'Эспрессо', volume: '30 мл', price: 120 },
      { name: 'Американо', volume: '200 мл', price: 170 },
      { name: 'Капучино', volume: '300 мл', price: 240 },
      { name: 'Латте', volume: '300 мл', price: 240 },
      { name: 'Флэт уайт', volume: '200 мл', price: 260 },
      { name: 'Раф', volume: '300 мл', price: 260 },
      { name: 'Какао', volume: '300 мл', price: 270 },
      { name: 'Матча (на альтернативном молоке)', volume: '300 мл', price: 270 },
    ],
  },
  {
    id: 'decaf',
    group: 'coffee-tea',
    name: 'Кофе без кофеина',
    dishes: [
      { name: 'Американо / эспрессо', price: 260 },
      { name: 'Капучино / латте', price: 280 },
    ],
  },
  {
    id: 'alternative-milk',
    group: 'coffee-tea',
    name: 'Кофе на альтернативном / безлактозном молоке',
    dishes: [{ name: 'Капучино / латте', price: 290 }],
  },
  {
    id: 'tea',
    group: 'coffee-tea',
    name: 'Чай',
    dishes: [
      { name: 'Чёрный / зелёный / травяной', volume: '1 л', price: 300 },
      { name: 'Малиновый', volume: '1 л', price: 400 },
      { name: 'Облепиховый', volume: '1 л', price: 400 },
    ],
  },
  {
    id: 'signature-drinks',
    group: 'signature-drinks',
    name: 'Авторские напитки',
    dishes: [
      { name: 'Арахисовый капучино с халвой', volume: '300 мл', price: 310 },
      { name: 'Фисташковый капучино', volume: '300 мл', price: 310 },
      { name: 'Сырный капучино', volume: '300 мл', price: 310 },
      { name: 'Бамбл апельсин', volume: '300 мл', price: 300 },
      { name: 'Бамбл вишня', volume: '300 мл', price: 300 },
    ],
  },
  {
    id: 'smoothies',
    group: 'smoothies',
    name: 'Смузи и милкшейки',
    dishes: [
      { name: 'Смузи клубника', volume: '250 мл', price: 320 },
      { name: 'Смузи манго-апельсин', volume: '250 мл', price: 320 },
      { name: 'Милкшейк в ассортименте', volume: '250 мл', price: 290 },
    ],
  },
  {
    id: 'extras',
    group: 'smoothies',
    name: 'Дополнительно',
    dishes: [
      { name: 'Молоко', volume: '50 мл', price: 50 },
      { name: 'Сливки 10%', volume: '50 мл', price: 50 },
      { name: 'Сироп', volume: '15 мл', price: 30 },
    ],
  },
]
