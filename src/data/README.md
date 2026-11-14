# Scientific data contract

The presentation layer does not own scientific facts. Keep exhibit and mission
content in the JSON files in this directory:

- `artifacts.json`: exhibit records and verified related IDs.
- `missions.json`: mission records and mission timelines.
- `claims.json`: atomic claims tied to one artifact and one or more sources.
- `sources.json`: source metadata and the claims linked to each source.
- `schemas/`: JSON Schemas for each record type.

Run `npm run validate:data` to check JSON syntax, required record fields,
unique identifiers, and cross-file references.

## Evidence and dates

Claims use `high`, `medium`, `low`, or `unverified` confidence. A source
`retrievalStatus` distinguishes retrieved content, reviewed NTRS metadata, and
references that could not be retrieved. `claimsSupported` means claims linked
to that source record; consult the claim's confidence and verification note
before treating a linked claim as verified.

Dates use the most precise value that the cited evidence supports. A partial
date such as `2011-05` is month precision; a NASA table's "commanded on" date
must not be relabeled as an exact physical deployment date. Keep mission end,
last communication, and physical artifact condition as distinct facts.

Status values are scoped to the known mission or equipment operation:

- `operational`: a source confirms operation at the time stated.
- `inactive`: a source confirms the artifact is not operating, while its
  associated mission may still be ongoing.
- `mission-ended`: the associated mission or operations ended; this does not
  imply that equipment was removed or physically disappeared.
- `unknown`: reviewed evidence does not establish the artifact's present
  operating condition.

Store NSSDC record identifiers only after confirming the specific catalog
record. NASA NTRS report identifiers are not NSSDC spacecraft catalog IDs.

## Discovery Room content

`discovery.js` contains newly authored learning-guide framing and explicit
references to existing artifact and claim IDs. It is not a scientific source;
the factual details remain in the linked claim records and their sources.
Missing claim or artifact references throw an error instead of being silently
omitted.

No `quizzes.json` file or quiz records are currently present. Do not add scored
questions until question text, answer choices, and answer keys are available
from an approved source.
