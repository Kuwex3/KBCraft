import type { ContactLink, ContactPhone } from '../types/contact'

export const contactLinks: ContactLink[] = [
  {
    id: 'vk',
    label: 'VK',
    href: 'https://rutube.ru/video/f3b615db135287a64584737e664e1e4b/?r=wd',
    image: '/images/vk.png',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    href: 'https://rutube.ru/video/f3b615db135287a64584737e664e1e4b/?r=wd',
    image: '/images/tg.png',
  },
  {
    id: 'gmail',
    label: 'Gmail',
    href: 'https://rutube.ru/video/f3b615db135287a64584737e664e1e4b/?r=wd',
    image: '/images/gmail.png',
  },
]

export const contactPhone: ContactPhone = {
  display: '+7.800.555.35.35',
  href: 'tel:+78005553535',
}