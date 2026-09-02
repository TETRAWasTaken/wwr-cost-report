import type { Category } from '../../data/costData'
import { categoryTotal, formatINR } from '../../data/costData'
import { useCountUp } from '../../hooks/useCountUp'
import PartsTable from './PartsTable'

interface Props {
  category: Category
  index: number
}

export default function CategorySection({ category, index }: Props) {
  const total = categoryTotal(category)
  const { ref, value } = useCountUp(total)
  const align = index % 2 === 0 ? 'left' : 'right'

  return (
    <section id={category.id} className={`scene scene--category align-${align}`}>
      <div className={`category-panel glass accent-${category.accent}`} ref={ref}>
        <span className="eyebrow">
          <span className="eyebrow__bar" /> {category.sector}
        </span>
        <h2 className="category-panel__title">{category.name}</h2>
        <p className="category-panel__tagline">{category.tagline}</p>
        <p className="category-panel__desc">{category.description}</p>

        <div className="category-panel__metrics">
          <div className="category-panel__odometer">
            <span className="category-panel__odometer-label">Commodity Total</span>
            <span className="category-panel__odometer-value">{formatINR(value)}</span>
          </div>

          <div className="category-panel__subcosts">
            <div className="subcost-item">
              <span className="subcost-label">Material</span>
              <span className="subcost-value">{formatINR(category.totals.materialCost)}</span>
            </div>
            <div className="subcost-item">
              <span className="subcost-label">Process & Labour</span>
              <span className="subcost-value">{formatINR(category.totals.processCost)}</span>
            </div>
            {category.totals.toolingCost > 0 && (
              <div className="subcost-item">
                <span className="subcost-label">Tooling</span>
                <span className="subcost-value">{formatINR(category.totals.toolingCost)}</span>
              </div>
            )}
          </div>
        </div>

        <PartsTable parts={category.parts} />
      </div>
    </section>
  )
}
