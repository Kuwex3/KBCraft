import { useState } from 'react'
import CustomSlot from '../components/CustomSlot'
import OptionModal from '../components/OptionModal'
import PageTitle from '../components/PageTitle'
import { customCategories } from '../data/custom'
import type { CategoryId } from '../types/custom'
import { formatPrice } from '../utils/formatPrice'
import './Custom.css'

type Selection = Partial<Record<CategoryId, string>>

export default function Custom() {
  const [selection, setSelection] = useState<Selection>({})
  const [activeId, setActiveId] = useState<CategoryId | null>(null)

  const activeCategory = customCategories.find((category) => category.id === activeId) ?? null

  const chosen = customCategories.map((category) => ({
    category,
    option: category.options.find((option) => option.id === selection[category.id]),
  }))

  const total = chosen.reduce((sum, item) => sum + (item.option?.price ?? 0), 0)
  const chosenCount = chosen.filter((item) => item.option).length
  const isComplete = chosenCount === customCategories.length

  const handleSelect = (optionId: string) => {
    if (!activeId) return
    setSelection((prev) => ({ ...prev, [activeId]: optionId }))
    setActiveId(null)
  }

  return (
    <section className="custom">
      <PageTitle>Собери свой уникальный девайс</PageTitle>

      <div className="custom__layout">
        <figure className="custom__preview">
          <img
            className="custom__preview-image"
            src="/images/layouts.png"
            alt="Схема клавиатуры в разобранном виде: кноб, свитчи, плата, шумоизоляция, пена корпуса и нижняя часть корпуса"
          />
        </figure>

        <div className="custom__panel">
          <ul className="custom__slots">
            {chosen.map(({ category, option }) => (
              <li key={category.id}>
                <CustomSlot
                  category={category}
                  option={option}
                  onOpen={() => setActiveId(category.id)}
                />
              </li>
            ))}
          </ul>

          <div className="custom__summary">
            <div className="custom__total">
              <span className="custom__total-label">Итого</span>
              <span className="custom__total-value">{formatPrice(total)}</span>
              <span className="custom__progress">
                Выбрано {chosenCount} из {customCategories.length}
              </span>
            </div>

            <button type="button" className="custom__submit" disabled={!isComplete}>
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>

      <OptionModal
        category={activeCategory}
        selectedId={activeCategory ? selection[activeCategory.id] : undefined}
        onSelect={handleSelect}
        onClose={() => setActiveId(null)}
      />
    </section>
  )
}