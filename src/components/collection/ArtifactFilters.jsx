import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import { getStatusLabel } from '../../data/collection.js'

function ArtifactFilters({
  destination,
  destinations,
  category,
  categories,
  status,
  statuses,
  onDestinationChange,
  onCategoryChange,
  onStatusChange,
  onReset,
  hasActiveFilters,
}) {
  return (
    <section aria-label="Collection filters" className="artifact-filters">
      <div className="filters-heading">
        <SlidersHorizontal aria-hidden="true" size={15} />
        <span>Refine collection</span>
      </div>

      <div className="filter-fields">
        <label className="filter-field">
          <span>Destination</span>
          <select
            onChange={(event) => onDestinationChange(event.target.value)}
            value={destination}
          >
            <option value="all">All destinations</option>
            {destinations.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-field">
          <span>Artifact category</span>
          <select
            onChange={(event) => onCategoryChange(event.target.value)}
            value={category}
          >
            <option value="all">All categories</option>
            {categories.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-field">
          <span>Known status</span>
          <select
            onChange={(event) => onStatusChange(event.target.value)}
            value={status}
          >
            <option value="all">All statuses</option>
            {statuses.map((value) => (
              <option key={value} value={value}>
                {getStatusLabel(value)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button
        className="reset-filters"
        disabled={!hasActiveFilters}
        onClick={onReset}
        type="button"
      >
        <RotateCcw aria-hidden="true" size={13} />
        Reset
      </button>
    </section>
  )
}

export default ArtifactFilters
