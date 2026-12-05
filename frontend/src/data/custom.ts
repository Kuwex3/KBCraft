import type { CustomCategory, Tier } from '../types/custom'

export const tierLabels: Record<Tier, string> = {
  budget: 'Бюджетный',
  mid: 'Средний',
  premium: 'Премиум',
}

export const customCategories: CustomCategory[] = [
  {
    id: 'keycaps',
    title: 'Кейкапы',
    pickLabel: 'Выберите кейкапы',
    image: '/images/keycap.png',
    options: [
      {
        id: 'keycaps-budget',
        name: 'ABS «Классика»',
        description: 'ABS-пластик, профиль OEM. Хороший вариант для первой сборки.',
        price: 1490,
        tier: 'budget',
      },
      {
        id: 'keycaps-mid',
        name: 'PBT «Молоко»',
        description: 'PBT толщиной 1,5 мм, профиль Cherry, 142 клавиши. Не лоснятся со временем.',
        price: 3490,
        tier: 'mid',
      },
      {
        id: 'keycaps-premium',
        name: 'PBT Double-Shot «Садовая партия»',
        description: 'Двойная заливка, русская и английская легенда, символы не стираются.',
        price: 5990,
        tier: 'premium',
      },
    ],
  },
  {
    id: 'switches',
    title: 'Свитчи',
    pickLabel: 'Выберите свитчи',
    image: '/images/switch.png',
    options: [
      {
        id: 'switches-budget',
        name: 'Outemu Red',
        description: 'Линейные, лёгкий ход, без заводской смазки. Подходят для игр.',
        price: 1290,
        tier: 'budget',
      },
      {
        id: 'switches-mid',
        name: 'Gateron Pro Yellow',
        description: 'Линейные, смазаны на заводе. Ход мягче и ровнее.',
        price: 2990,
        tier: 'mid',
      },
      {
        id: 'switches-premium',
        name: 'Gateron Oil King',
        description: 'Линейные с густой смазкой. Глубокий, мягкий звук.',
        price: 4590,
        tier: 'premium',
      },
    ],
  },
  {
    id: 'plate',
    title: 'Плата',
    pickLabel: 'Выберите плату',
    image: '/images/plate.png',
    options: [
      {
        id: 'plate-budget',
        name: 'Hot-swap, USB',
        description: 'Проводная плата с горячей заменой свитчей.',
        price: 1490,
        tier: 'budget',
      },
      {
        id: 'plate-mid',
        name: 'Hot-swap, Bluetooth + 2.4G',
        description: 'Беспроводная плата, подключение к трём устройствам и донгл.',
        price: 3290,
        tier: 'mid',
      },
      {
        id: 'plate-premium',
        name: 'Hot-swap, tri-mode, RGB',
        description: 'Три режима связи, South-facing RGB и опрос 8000 Гц.',
        price: 5490,
        tier: 'premium',
      },
    ],
  },
  {
    id: 'foam',
    title: 'Шумоизоляция',
    pickLabel: 'Выберите шумоизоляцию',
    image: '/images/foam.png',
    options: [
      {
        id: 'foam-budget',
        name: 'Слой IXPE',
        description: 'Тонкая плёнка под платой. Убирает пустой звон.',
        price: 390,
        tier: 'budget',
      },
      {
        id: 'foam-mid',
        name: 'Силиконовая прокладка',
        description: 'Плотный силикон. Звук становится мягче и ниже.',
        price: 890,
        tier: 'mid',
      },
      {
        id: 'foam-premium',
        name: 'Poron в несколько слоёв',
        description: 'Многослойная прокладка для максимально глухого звука.',
        price: 1590,
        tier: 'premium',
      },
    ],
  },
  {
    id: 'caseFoam',
    title: 'Шумоизоляция корпуса',
    pickLabel: 'Выберите шумоизоляцию корпуса',
    image: '/images/case_foam.png',
    options: [
      {
        id: 'case-foam-budget',
        name: 'Поролон',
        description: 'Простой слой на дне корпуса.',
        price: 490,
        tier: 'budget',
      },
      {
        id: 'case-foam-mid',
        name: 'EVA-демпфер',
        description: 'Плотный слой, который гасит эхо внутри корпуса.',
        price: 990,
        tier: 'mid',
      },
      {
        id: 'case-foam-premium',
        name: 'Poron и силиконовый дампер',
        description: 'Двойной слой. Самый тихий и приглушённый вариант.',
        price: 1890,
        tier: 'premium',
      },
    ],
  },
  {
    id: 'case',
    title: 'Кейс',
    pickLabel: 'Выберите кейс',
    image: '/images/case.png',
    options: [
      {
        id: 'case-budget',
        name: 'ABS-пластик',
        description: 'Лёгкий корпус с матовым покрытием.',
        price: 1990,
        tier: 'budget',
      },
      {
        id: 'case-mid',
        name: 'Прозрачный поликарбонат',
        description: 'Видно плату и подсветку. Корпус прочнее обычного пластика.',
        price: 4490,
        tier: 'mid',
      },
      {
        id: 'case-premium',
        name: 'Алюминий CNC',
        description: 'Фрезерованный корпус. Вес, жёсткость и чистый звук.',
        price: 9990,
        tier: 'premium',
      },
    ],
  },
]