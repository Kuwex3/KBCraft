export type CartItemKind = 'product' | 'build'

export interface CartItem {
  uid: string
  kind: CartItemKind
  name: string
  price: number
  image: string
  productId?: number
  description?: string
}

export type NewCartItem = Omit<CartItem, 'uid'>