import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { CartItem, NewCartItem } from '../types/cart'
import { CartContext, type CartContextValue } from './CartContext'

const STORAGE_KEY = 'kbcraft-cart'

const createUid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null) return false
  const item = value as Record<string, unknown>

  return (
    typeof item.uid === 'string' &&
    typeof item.name === 'string' &&
    typeof item.price === 'number' &&
    typeof item.image === 'string'
  )
}

function loadItems(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []

    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter(isCartItem) : []
  } catch {
    return []
  }
}

interface CartProviderProps {
  children: ReactNode
}

export default function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>(loadItems)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      return
    }
  }, [items])

  const addItem = useCallback((item: NewCartItem) => {
    const uid = createUid()
    setItems((prev) => [...prev, { ...item, uid }])
  }, [])

  const removeItem = useCallback((uid: string) => {
    setItems((prev) => prev.filter((item) => item.uid !== uid))
  }, [])

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.length,
      total: items.reduce((sum, item) => sum + item.price, 0),
      addItem,
      removeItem,
    }),
    [items, addItem, removeItem],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}