import { useEffect, useRef, useState } from 'react'
import { useCart } from '../hooks/useCart'
import type { NewCartItem } from '../types/cart'

const FEEDBACK_MS = 1500

interface AddToCartButtonProps {
  item: NewCartItem | null
  className: string
  label: string
}

export default function AddToCartButton({ item, className, label }: AddToCartButtonProps) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const handleClick = () => {
    if (!item) return

    addItem(item)
    setAdded(true)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setAdded(false), FEEDBACK_MS)
  }

  return (
    <button
      type="button"
      className={className}
      disabled={!item}
      aria-live="polite"
      onClick={handleClick}
    >
      {added ? 'Добавлено ✓' : label}
    </button>
  )
}