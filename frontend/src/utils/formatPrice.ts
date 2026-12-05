const formatter = new Intl.NumberFormat('ru-RU')

export const formatPrice = (value: number) => `${formatter.format(value)} ₽`