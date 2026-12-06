import { REGIONS } from '../data/mock.js'
import { ChevronDownIcon } from './Icons.jsx'

// Výběr regionu s malým popiskem nad hodnotou (podle návrhu).
function RegionSelect({ value, onChange, id = 'region' }) {
  return (
    <label className="region-select" htmlFor={id}>
      <span className="field-mini-label">Region</span>
      <span className="region-select-value">
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
          {REGIONS.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
        <ChevronDownIcon width={14} height={14} />
      </span>
    </label>
  )
}

export default RegionSelect
