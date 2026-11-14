import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react'

function EvidenceFilters({
  filters,
  options,
  onChange,
  onReset,
  hasActiveFilters,
}) {
  return (
    <section aria-label="Evidence filters" className="evidence-filters">
      <div className="evidence-filters-heading">
        <SlidersHorizontal aria-hidden="true" size={15} />
        <span>Refine evidence</span>
      </div>

      <label className="evidence-search">
        <Search aria-hidden="true" size={16} />
        <span className="visually-hidden">Search claims, artifacts, and sources</span>
        <input
          onChange={(event) => onChange('query', event.target.value)}
          placeholder="Search claims, artifacts, sources..."
          type="search"
          value={filters.query}
        />
        {filters.query && (
          <button
            aria-label="Clear evidence search"
            className="clear-search"
            onClick={() => onChange('query', '')}
            type="button"
          >
            <X aria-hidden="true" size={15} />
          </button>
        )}
      </label>

      <div className="evidence-filter-fields">
        <label className="filter-field">
          <span>Destination</span>
          <select
            onChange={(event) => onChange('destination', event.target.value)}
            value={filters.destination}
          >
            <option value="all">All destinations</option>
            {options.destinations.map((destination) => (
              <option key={destination} value={destination}>
                {destination}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-field">
          <span>Artifact</span>
          <select
            onChange={(event) => onChange('artifactId', event.target.value)}
            value={filters.artifactId}
          >
            <option value="all">All artifacts</option>
            {options.artifacts.map((artifact) => (
              <option key={artifact.artifactId} value={artifact.artifactId}>
                {artifact.commonName}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-field">
          <span>Claim confidence</span>
          <select
            onChange={(event) => onChange('confidence', event.target.value)}
            value={filters.confidence}
          >
            <option value="all">All recorded values</option>
            {options.confidences.map((confidence) => (
              <option key={confidence} value={confidence}>
                {confidence === 'unverified' ? 'Unverified' : confidence}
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

export default EvidenceFilters
