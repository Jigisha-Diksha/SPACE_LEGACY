import artifactRecords from './artifacts.json'
import claimRecords from './claims.json'
import missionRecords from './missions.json'
import sourceRecords from './sources.json'

export const artifacts = artifactRecords
export const claims = claimRecords
export const missions = missionRecords
export const sources = sourceRecords

const artifactsById = new Map(artifacts.map((artifact) => [artifact.artifactId, artifact]))
const missionsById = new Map(missions.map((mission) => [mission.missionId, mission]))
const sourcesById = new Map(sources.map((source) => [source.sourceId, source]))

export const evidenceClaims = claims.map((claim) => {
  const artifact = artifactsById.get(claim.artifactId) ?? null
  const relatedMissions = (artifact?.missionIds ?? [])
    .map((missionId) => missionsById.get(missionId))
    .filter(Boolean)
  const relatedSources = (claim.sourceIds ?? [])
    .map((sourceId) => sourcesById.get(sourceId))
    .filter(Boolean)

  return {
    ...claim,
    artifact,
    destination: artifact?.destination ?? null,
    missions: relatedMissions,
    sources: relatedSources,
  }
})

function unique(values) {
  return [...new Set(values.filter(Boolean))]
}

export function getEvidenceOptions(records) {
  const artifactsInClaims = records
    .map((claim) => claim.artifact)
    .filter(Boolean)
    .filter((artifact, index, list) =>
      list.findIndex((candidate) => candidate.artifactId === artifact.artifactId) === index,
    )

  return {
    destinations: unique(records.map((claim) => claim.destination)).sort(),
    artifacts: artifactsInClaims,
    confidences: unique(records.map((claim) => claim.confidence)).sort(),
  }
}

export function filterEvidenceClaims(records, filters) {
  const queryTerms = filters.query
    .trim()
    .toLocaleLowerCase()
    .split(/\s+/)
    .filter(Boolean)

  return records.filter((claim) => {
    const matchesDestination =
      filters.destination === 'all' || claim.destination === filters.destination
    const matchesArtifact =
      filters.artifactId === 'all' || claim.artifactId === filters.artifactId
    const matchesConfidence =
      filters.confidence === 'all' || claim.confidence === filters.confidence
    const searchableText = [
      claim.claimText,
      claim.artifact?.officialName,
      claim.artifact?.commonName,
      ...claim.sources.map((source) => source.title),
    ]
      .filter(Boolean)
      .join(' ')
      .toLocaleLowerCase()
    const matchesQuery = queryTerms.every((term) => searchableText.includes(term))

    return matchesDestination && matchesArtifact && matchesConfidence && matchesQuery
  })
}

export function groupEvidenceClaims(records) {
  const groups = new Map()

  records.forEach((claim) => {
    const key = `${claim.destination ?? ''}:${claim.artifactId}`

    if (!groups.has(key)) {
      groups.set(key, {
        artifact: claim.artifact,
        artifactId: claim.artifactId,
        destination: claim.destination,
        claims: [],
      })
    }

    groups.get(key).claims.push(claim)
  })

  return [...groups.values()]
}

export function getRelatedClaims(claim) {
  if (!claim) return []

  return evidenceClaims.filter(
    (candidate) =>
      candidate.artifactId === claim.artifactId &&
      candidate.claimId !== claim.claimId,
  )
}
