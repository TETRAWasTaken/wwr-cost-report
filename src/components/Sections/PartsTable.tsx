import type { Part } from '../../data/costData'
import { formatINR } from '../../data/costData'

export default function PartsTable({ parts }: { parts: Part[] }) {
  return (
    <div className="parts-table" role="table" aria-label="Parts cost breakdown">
      <div className="parts-table__row parts-table__row--head" role="row">
        <span role="columnheader" className="col-code">Code</span>
        <span role="columnheader" className="col-component">Component & Process</span>
        <span role="columnheader" className="col-type">Type</span>
        <span role="columnheader" className="col-qty">Qty</span>
        <span role="columnheader" className="col-unit">Unit Cost</span>
        <span role="columnheader" className="col-total">Total</span>
      </div>
      {parts.map((p) => (
        <div className="parts-table__row" role="row" key={p.id}>
          <span className="parts-table__code col-code" role="cell">
            <span className="code-pill">{p.partCode || p.asmCode || '—'}</span>
          </span>
          <span className="parts-table__meta col-component" role="cell">
            <strong className="parts-table__name">{p.name}</strong>
            {p.process && <span className="parts-table__process">{p.process}</span>}
            {p.manHours && (
              <span className="parts-table__labour-tag">
                ⏱ {p.manHours} {p.labourCost ? `(₹ ${p.labourCost.toLocaleString('en-IN')})` : ''}
              </span>
            )}
          </span>
          <span className="col-type" role="cell">
            <span className={`type-badge type-badge--${p.type.toLowerCase()}`}>{p.type}</span>
          </span>
          <span className="col-qty" role="cell">&times;{p.qty}</span>
          <span className="col-unit" role="cell">{formatINR(p.unitCost)}</span>
          <span className="parts-table__total col-total" role="cell">{formatINR(p.totalCost)}</span>
        </div>
      ))}
    </div>
  )
}
