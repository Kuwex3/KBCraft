export type PaymentMethodId = 'sbp' | 'card' | 'crypto'

export interface PaymentMethod {
  id: PaymentMethodId
  label: string
  logo: string
}