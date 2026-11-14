import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const projectRoot = new URL('../', import.meta.url)

function readJson(path) {
  const filePath = fileURLToPath(new URL(path, projectRoot))

  try {
    return JSON.parse(readFileSync(filePath, 'utf8'))
  } catch (error) {
    throw new Error(`Invalid JSON in ${path}: ${error.message}`)
  }
}

function requireRecord(condition, message) {
  if (!condition) {
    throw new Error(message)
  }
}

function requireWebUrl(value, label) {
  let url

  try {
    url = new URL(value)
  } catch {
    throw new Error(`${label} is not a valid URL`)
  }

  requireRecord(
    url.protocol === 'http:' || url.protocol === 'https:',
    `${label} must use an HTTP(S) URL`,
  )
}

function uniqueIndex(records, key, label) {
  const index = new Map()

  for (const record of records) {
    const id = record[key]
    requireRecord(typeof id === 'string' && id.length > 0, `${label} has an empty ${key}`)
    requireRecord(!index.has(id), `Duplicate ${label} ID: ${id}`)
    index.set(id, record)
  }

  return index
}

const artifacts = readJson('src/data/artifacts.json')
const missions = readJson('src/data/missions.json')
const sources = readJson('src/data/sources.json')
const claims = readJson('src/data/claims.json')

for (const schemaPath of [
  'src/data/schemas/artifact.schema.json',
  'src/data/schemas/mission.schema.json',
  'src/data/schemas/source.schema.json',
  'src/data/schemas/claim.schema.json',
]) {
  readJson(schemaPath)
}

requireRecord(Array.isArray(artifacts), 'artifacts.json must contain an array')
requireRecord(Array.isArray(missions), 'missions.json must contain an array')
requireRecord(Array.isArray(sources), 'sources.json must contain an array')
requireRecord(Array.isArray(claims), 'claims.json must contain an array')
requireRecord(artifacts.length === 4, `Expected 4 artifacts; found ${artifacts.length}`)

const artifactIndex = uniqueIndex(artifacts, 'artifactId', 'artifact')
const missionIndex = uniqueIndex(missions, 'missionId', 'mission')
const sourceIndex = uniqueIndex(sources, 'sourceId', 'source')
const claimIndex = uniqueIndex(claims, 'claimId', 'claim')
const catalogIdentifiers = new Set()
const packageCatalogIdentifiers = new Set()

function validateCatalogReference(reference, label, entityType) {
  requireRecord(reference.entityType === entityType, `${label} has an unexpected catalog entity type`)
  requireRecord(
    sourceIndex.has(reference.sourceId),
    `${label} references missing catalog source ${reference.sourceId}`,
  )

  const source = sourceIndex.get(reference.sourceId)
  requireRecord(
    source.catalogIdentifier === 'NSSDC 74-15d',
    `${label} does not reference the expected historical NSSDC catalog`,
  )
  requireRecord(
    !catalogIdentifiers.has(reference.catalogIdentifier),
    `Duplicate NSSDC entry identifier: ${reference.catalogIdentifier}`,
  )
  catalogIdentifiers.add(reference.catalogIdentifier)

  if (source.retrievalStatus === 'blocked') {
    requireRecord(
      reference.verificationStatus !== 'verified',
      `${label} is marked verified although its catalog source is blocked`,
    )
  }
  if (reference.pageReference) {
    requireRecord(
      reference.verificationStatus === 'verified',
      `${label} has a page reference without a verified catalog entry`,
    )
  }
}

for (const artifact of artifacts) {
  for (const missionId of artifact.missionIds) {
    requireRecord(missionIndex.has(missionId), `${artifact.artifactId} references missing mission ${missionId}`)
    requireRecord(
      missionIndex.get(missionId).artifactIds.includes(artifact.artifactId),
      `${missionId} is missing reciprocal artifact reference ${artifact.artifactId}`,
    )
  }

  for (const claimId of artifact.claimIds) {
    requireRecord(claimIndex.has(claimId), `${artifact.artifactId} references missing claim ${claimId}`)
    requireRecord(
      claimIndex.get(claimId).artifactId === artifact.artifactId,
      `${artifact.artifactId} links claim ${claimId} assigned to a different artifact`,
    )
  }

  for (const sourceId of artifact.sourceIds) {
    requireRecord(sourceIndex.has(sourceId), `${artifact.artifactId} references missing source ${sourceId}`)
  }

  for (const reference of artifact.nssdcCatalogReferences ?? []) {
    validateCatalogReference(reference, artifact.artifactId, 'experiment')
    requireRecord(
      missionIndex.has(reference.missionId),
      `${artifact.artifactId} catalog reference uses missing mission ${reference.missionId}`,
    )
    requireRecord(
      artifact.missionIds.includes(reference.missionId),
      `${artifact.artifactId} catalog reference is not associated with mission ${reference.missionId}`,
    )
  }

  for (const { sourceIds } of artifact.scientificInstrumentsOrComponents) {
    for (const sourceId of sourceIds) {
      requireRecord(sourceIndex.has(sourceId), `${artifact.artifactId} component references missing source ${sourceId}`)
    }
  }

  for (const item of artifact.scientificDiscoveries) {
    requireRecord(claimIndex.has(item.claimId), `${artifact.artifactId} discovery references missing claim ${item.claimId}`)
    requireRecord(
      claimIndex.get(item.claimId).artifactId === artifact.artifactId,
      `${artifact.artifactId} discovery links claim ${item.claimId} assigned to a different artifact`,
    )
  }

  for (const item of artifact.missionTimeline) {
    for (const sourceId of item.sourceIds) {
      requireRecord(sourceIndex.has(sourceId), `${artifact.artifactId} timeline references missing source ${sourceId}`)
    }
  }

  for (const image of artifact.nasaImageReferences) {
    requireRecord(sourceIndex.has(image.sourceId), `${artifact.artifactId} image references missing source ${image.sourceId}`)
    requireWebUrl(image.url, `${artifact.artifactId} image URL`)
  }

  if (artifact.nssdcReference?.url) {
    requireWebUrl(artifact.nssdcReference.url, `${artifact.artifactId} NSSDC URL`)
  }
}

for (const mission of missions) {
  for (const artifactId of mission.artifactIds) {
    requireRecord(artifactIndex.has(artifactId), `${mission.missionId} references missing artifact ${artifactId}`)
    requireRecord(
      artifactIndex.get(artifactId).missionIds.includes(mission.missionId),
      `${artifactId} is missing reciprocal mission reference ${mission.missionId}`,
    )
  }

  for (const sourceId of mission.sourceIds) {
    requireRecord(sourceIndex.has(sourceId), `${mission.missionId} references missing source ${sourceId}`)
  }

  if (mission.nssdcCatalogReference) {
    const reference = mission.nssdcCatalogReference
    validateCatalogReference(reference, mission.missionId, 'spacecraft-package')
    packageCatalogIdentifiers.add(reference.catalogIdentifier)
    requireRecord(
      mission.sourceIds.includes(reference.sourceId),
      `${mission.missionId} catalog source is missing from sourceIds`,
    )
  }

  for (const event of mission.timeline) {
    for (const sourceId of event.sourceIds) {
      requireRecord(sourceIndex.has(sourceId), `${mission.missionId} timeline references missing source ${sourceId}`)
    }
  }
}

for (const artifact of artifacts) {
  for (const reference of artifact.nssdcCatalogReferences ?? []) {
    if (reference.parentIdentifier) {
      requireRecord(
        packageCatalogIdentifiers.has(reference.parentIdentifier),
        `${artifact.artifactId} experiment ${reference.catalogIdentifier} has unknown parent package ${reference.parentIdentifier}`,
      )
    }
    requireRecord(
      artifact.sourceIds.includes(reference.sourceId),
      `${artifact.artifactId} catalog source is missing from sourceIds`,
    )
  }
}

for (const claim of claims) {
  requireRecord(artifactIndex.has(claim.artifactId), `${claim.claimId} references missing artifact ${claim.artifactId}`)
  requireRecord(claim.sourceIds.length > 0, `${claim.claimId} must reference at least one source`)
  requireRecord(
    artifactIndex.get(claim.artifactId).claimIds.includes(claim.claimId),
    `${claim.artifactId} is missing reciprocal claim reference ${claim.claimId}`,
  )

  for (const sourceId of claim.sourceIds) {
    requireRecord(sourceIndex.has(sourceId), `${claim.claimId} references missing source ${sourceId}`)
    requireRecord(
      sourceIndex.get(sourceId).claimsSupported.includes(claim.claimId),
      `${sourceId} is missing reciprocal claim reference ${claim.claimId}`,
    )
  }

  if (claim.confidence === 'high') {
    requireRecord(
      claim.sourceIds.some((sourceId) => sourceIndex.get(sourceId).retrievalStatus !== 'blocked'),
      `${claim.claimId} is high confidence but only links to blocked sources`,
    )
  }
}

for (const source of sources) {
  requireWebUrl(source.url, `${source.sourceId} source URL`)

  if (source.accessStatus) {
    requireRecord(
      ['retrieved', 'metadata-retrieved', 'blocked'].includes(source.accessStatus),
      `${source.sourceId} has invalid accessStatus ${source.accessStatus}`,
    )
    requireRecord(
      source.accessStatus === source.retrievalStatus,
      `${source.sourceId} accessStatus disagrees with retrievalStatus`,
    )
  }

  if (source.publicationDate) {
    requireRecord(
      /^\d{4}(-\d{2}(-\d{2})?)?$/.test(source.publicationDate),
      `${source.sourceId} has an invalid publicationDate precision`,
    )
  }

  for (const claimId of source.claimsSupported) {
    requireRecord(claimIndex.has(claimId), `${source.sourceId} references missing claim ${claimId}`)
    requireRecord(
      claimIndex.get(claimId).sourceIds.includes(source.sourceId),
      `${claimId} is missing reciprocal source reference ${source.sourceId}`,
    )
  }
}

const unverifiedClaims = claims.filter((claim) => claim.confidence === 'unverified')
const blockedSources = sources.filter((source) => source.retrievalStatus === 'blocked')
console.log(
  `Validation passed: ${artifacts.length} artifacts, ${missions.length} missions, ` +
    `${claims.length} claims, ${sources.length} sources; IDs, source links, and historical catalog references are consistent.`,
)
console.log(`Unverified claims requiring follow-up: ${unverifiedClaims.map((claim) => claim.claimId).join(', ') || 'none'}`)
console.log(`Blocked sources requiring follow-up: ${blockedSources.map((source) => source.sourceId).join(', ') || 'none'}`)
