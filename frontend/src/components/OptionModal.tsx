import { useEffect, useRef, type MouseEvent } from 'react'
import { tierLabels } from '../data/custom'
import type { CustomCategory } from '../types/custom'
import { formatPrice } from '../utils/formatPrice'
import './OptionModal.css'

interface OptionModalProps {
  category: CustomCategory | null
  selectedId?: string
  onSelect: (optionId: string) => void
  onClose: () => void
}

export default function OptionModal({ category, selectedId, onSelect, onClose }: OptionModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (category && !dialog.open) {
      dialog.showModal()
    }

    if (!category && dialog.open) {
      dialog.close()
    }
  }, [category])

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="option-modal"
      aria-labelledby="option-modal-title"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      {category && (
        <div className="option-modal__body">
          <header className="option-modal__header">
            <h2 id="option-modal-title" className="option-modal__title">
              {category.pickLabel}
            </h2>
            <button
              type="button"
              className="option-modal__close"
              onClick={onClose}
              aria-label="Закрыть окно"
            >
              ×
            </button>
          </header>

          <ul className="option-modal__list">
            {category.options.map((option) => {
              const isSelected = option.id === selectedId
              const className = isSelected
                ? 'option-modal__option option-modal__option--selected'
                : 'option-modal__option'

              return (
                <li key={option.id}>
                  <button
                    type="button"
                    className={className}
                    aria-pressed={isSelected}
                    onClick={() => onSelect(option.id)}
                  >
                    <span className={`option-modal__tier option-modal__tier--${option.tier}`}>
                      {tierLabels[option.tier]}
                    </span>
                    <img className="option-modal__image" src={category.image} alt="" />
                    <span className="option-modal__name">{option.name}</span>
                    <span className="option-modal__description">{option.description}</span>
                    <span className="option-modal__price">{formatPrice(option.price)}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </dialog>
  )
}