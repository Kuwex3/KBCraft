import type { PaymentMethod } from '../types/payment'

export const paymentMethods: PaymentMethod[] = [
  { id: 'sbp', label: 'СБП', logo: '/images/sbp.png' },
  { id: 'card', label: 'Банковская карта', logo: '/images/mastercard.png' },
  { id: 'crypto', label: 'Криптовалюта', logo: '/images/tether.png' },
]