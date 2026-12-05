import { createContext } from 'react'
import type { CartItem, NewCartItem } from '../types/cart'

export interface CartContextValue {
  items: CartItem[]
  count: number
  total: number
  addItem: (item: NewCartItem) => void
  removeItem: (uid: string) => void
}

export const CartContext = createContext<CartContextValue | null>(null)