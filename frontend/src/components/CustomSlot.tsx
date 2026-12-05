import { tierLabels } from '../data/custom'
import type { CustomCategory, CustomOption } from '../types/custom'
import { formatPrice } from '../utils/formatPrice'
import './CustomSlot.css'

interface CustomSlotProps {
  category: CustomCategory
  option?: CustomOption
  onOpen: () => void
}

export default function CustomSlot({ category, option, onOpen }: CustomSlotProps) {
  const className = option ? 'custom-slot custom-slot--selected' : 'custom-slot'
  const minPrice = Math.min(...category.options.map((item) => item.price))

  return (
    <button type="button" className={className} onClick={onOpen} aria-haspopup="dialog">
      <img className="custom-slot__image" src={category.image} alt="" />

      <span className="custom-slot__info">
        <span className="custom-slot__title">{option ? category.title : category.pickLabel}</span>
        <span className="custom-slot__choice">
          {option
            ? `${option.name} · ${tierLabels[option.tier]}`
            : `Три варианта, от ${formatPrice(minPrice)}`}
        </span>
      </span>

      <span className="custom-slot__price">{option ? formatPrice(option.price) : '—'}</span>
    </button>
  )
}