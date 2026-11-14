import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import PageIntro from '../components/ui/PageIntro.jsx'
import ArtifactCard from '../components/collection/ArtifactCard.jsx'
import ArtifactFilters from '../components/collection/ArtifactFilters.jsx'
import {
  artifacts,
  filterArtifacts,
  getCollectionOptions,
} from '../data/collection.js'

const initialFilters = {
  destination: 'all',
  category: 'all',
  status: 'all',
  query: '',
}

function ExplorePage() {
  const [filters, setFilters] = useState(initialFilters)
  const [searchParams, setSearchParams] = useSearchParams()
  const options = useMemo(() => getCollectionOptions(artifacts), [])
  const requestedDestination = searchParams.get('destination')
  const destination = options.destinations.includes(requestedDestination)
    ? requestedDestination
    : 'all'
  const activeFilters = useMemo(
    () => ({ ...filters, destination }),
    [destination, filters],
  )
  const visibleArtifacts = useMemo(
    () => filterArtifacts(artifacts, activeFilters),
    [activeFilters],
  )
  const hasActiveFilters = Object.entries(activeFilters).some(
    ([key, value]) => value !== initialFilters[key],
  )

  function updateFilter(key, value) {
    if (key === 'destination') {
      const nextSearchParams = new URLSearchParams(searchParams)

      if (value === 'all') {
        nextSearchParams.delete('destination')
      } else {
        nextSearchParams.set('destination', value)
      }

      setSearchParams(nextSearchParams, { replace: true })
      return
    }

    setFilters((current) => ({ ...current, [key]: value }))
  }

  function resetFilters() {
    setFilters(initialFilters)
    setSearchParams({}, { replace: true })
  }

  const itemCountLabel = `${visibleArtifacts.length} ${
    visibleArtifacts.length === 1 ? 'artifact' : 'artifacts'
  }`

  return (
    <div className="page-width content-page explore-page">
      <div className="explore-heading-row">
        <PageIntro
          description="Meet the machines and experiments that carried human curiosity to the Moon and Mars. Explore their engineering, mission histories and scientific legacy through a source-aware collection."
          eyebrow="THE COLLECTION"
          title="Explore the Legacy"
        />
        <div
          aria-label={`${artifacts.length} artifacts in the collection`}
          className="collection-count"
          role="group"
        >
          <span>{String(artifacts.length).padStart(2, '0')}</span>
          <p>ARTIFACTS<br />IN THE COLLECTION</p>
        </div>
      </div>

      <section aria-label="Explore artifacts" className="collection-browser">
        <div className="collection-controls">
          <div className="planet-selector-wrap">
            <p className="control-kicker">CHOOSE A WORLD</p>
            <div aria-label="Filter by planet" className="planet-selector" role="group">
              <button
                aria-pressed={destination === 'all'}
                className={destination === 'all' ? 'is-selected' : ''}
                onClick={() => updateFilter('destination', 'all')}
                type="button"
              >
                All
              </button>
              {options.destinations.map((destination) => (
                <button
                  aria-pressed={activeFilters.destination === destination}
                  className={activeFilters.destination === destination ? 'is-selected' : ''}
                  key={destination}
                  onClick={() => updateFilter('destination', destination)}
                  type="button"
                >
                  {destination}
                </button>
              ))}
            </div>
          </div>

          <label className="artifact-search">
            <Search aria-hidden="true" size={17} />
            <span className="visually-hidden">Search artifacts and missions</span>
            <input
              onChange={(event) => updateFilter('query', event.target.value)}
              placeholder="Search artifacts, missions, science..."
              type="search"
              value={filters.query}
            />
            {filters.query && (
              <button
                aria-label="Clear search"
                className="clear-search"
                onClick={() => updateFilter('query', '')}
                type="button"
              >
                <X aria-hidden="true" size={15} />
              </button>
            )}
          </label>
        </div>

        <ArtifactFilters
          category={filters.category}
          categories={options.categories}
          destination={destination}
          destinations={options.destinations}
          hasActiveFilters={hasActiveFilters}
          onCategoryChange={(value) => updateFilter('category', value)}
          onDestinationChange={(value) => updateFilter('destination', value)}
          onReset={resetFilters}
          onStatusChange={(value) => updateFilter('status', value)}
          status={filters.status}
          statuses={options.statuses}
        />

        <div className="collection-results-heading">
          <p role="status">{itemCountLabel} <span>shown</span></p>
          <span className="collection-results-rule" />
          <p className="collection-results-note">MISSION HISTORY · ENGINEERING · EVIDENCE</p>
        </div>

        {visibleArtifacts.length > 0 ? (
          <div className="artifact-grid">
            {visibleArtifacts.map((artifact, index) => (
              <ArtifactCard artifact={artifact} index={index} key={artifact.artifactId} />
            ))}
          </div>
        ) : (
          <div className="empty-results">
            <span className="empty-results-mark" aria-hidden="true">
              <Search size={22} strokeWidth={1.3} />
            </span>
            <p className="eyebrow">NO MATCHES FOUND</p>
            <h2>Nothing in this part of the archive.</h2>
            <p>Try a different search or clear the filters to see the full collection.</p>
            <button className="button button-outline" onClick={resetFilters} type="button">
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  )
}

export default ExplorePage
