# Scientific content and verification methodology

SPACE LEGACY separates exhibit presentation from scientific records. Artifacts, missions,
claims, and sources are maintained in JSON under `src/data/`; presentation components must
not turn missing or unverified values into facts.

## Source selection and classification

1. Prefer NASA and NSSDC material, followed by technical reports and official historical
   references. Use a source for a claim only when the retrieved source content supports that
   claim.
2. Classify source roles in documentation only when justified. A NASA announcement can be a
   primary source for the announcement it makes and a secondary source for its summary of
   earlier events. Official institutional ownership alone does not make every page a primary
   source.
3. Keep source records separate from claim records. `claimsSupported` and each claim's
   `sourceIds` express the intended relationship; source links are not proof by themselves.
4. Record failed or limited retrieval explicitly. Do not treat an inaccessible source as
   evidence that a claim is true or false.
5. Do not add quotations, page numbers, image URLs, catalog entries, or scientific findings
   unless they can be checked in the source.

## Claim verification

- Each claim has a stable `claimId`, an `artifactId`, `claimText`, `sourceIds`, `confidence`,
  and a `verificationNote`.
- Write narrow, factual claims that do not extend beyond their cited evidence. If a date or
  status cannot be checked, preserve the existing verification flag or leave the value
  unverified/null.
- Distinguish the event types represented in mission timelines: deployment, operation,
  last communication, contact-attempt end, shutdown, and mission termination are not
  interchangeable.
- Do not infer the status of an individual instrument from the overall status of its mission.
  A mission-ending date does not describe the physical condition or removal of its equipment.
- Use only verification categories present in the data. A successfully opened URL does not
  promote a claim to verified status.

## Historical NSSDC catalog handling

The optional `nssdcCatalogReference` and `nssdcCatalogReferences` structures distinguish
catalog entities (for example, spacecraft/package versus experiment) and can carry a
`sourceId`, `catalogIdentifier`, parent package identifier, page reference, verification
status, and verification note. These additions are optional and preserve older records.
Source metadata such as `publisher`, `publicationDate`, `accessStatus`, `catalogIdentifier`,
and `pageReference` is also optional; values are populated only when supported.

For the historic *NSSDC 74-15d, Data Catalog of Satellite Experiments — Planetology,
Supplement No. 2d* (December 1974), the PDF at
<https://ntrs.nasa.gov/api/citations/19750007503/downloads/19750007503.pdf> could not be
retrieved for this audit. The identifiers in the project brief are stored as historical,
URL-provided references with `url-provided-record-not-retrieved` status. No page references
are asserted, and the catalog source has no supported scientific claims until its contents
can be checked. These historical identifiers do not indicate current operation and are not
modern NSSDC API data.

The entity distinction is important: Apollo 11 used EASEP, not ALSEP; Apollo 11's laser
ranging retroreflector is a distinct experiment with a parent EASEP package identifier. The
Apollo 12, 14, 15, 16, and 17 ALSEP package identifiers are kept on their respective mission
records rather than assigned to the Apollo 11 artifact.

## Stage 3E audit scope and decisions

- Six ALSEP claims were added from NASA's retrieved 2018 history article. They describe
  experiment purpose or NASA's broad science-return statement, not specific measured
  discoveries. PSEP's inclusion in both the early Apollo EASEP context and the later ALSEP
  program is kept distinct; it does not make the Apollo 11 retroreflector an ALSEP instrument.
- The ALSEP discovery summary is limited to the broad result supported by the added claim.
  Detailed instrument-by-instrument findings remain out of scope until directly sourced.
- The Apollo 11 mission record and retroreflector artifact have separate package and
  experiment references. Apollo 12–17 package IDs are linked to their corresponding mission
  records. All remain explicitly unverified against the blocked catalog PDF.
- Opportunity's last communication and mission-end announcement are supported by NASA's
  retrieved 2019 release. Spirit's last-communication month and exact end date for NASA's
  communication attempts remain unverified; existing date-verification flags are preserved.

## Source metadata compatibility

`sourceType` remains part of the existing schema. Optional metadata fields extend it without
requiring changes to older source records. The legacy `retrievalStatus` is retained; when
`accessStatus` is present, validation requires it to agree with the recorded retrieval
outcome. Publication dates use only the precision supported by the source (the 1974 catalog
record uses `1974-12`). Missing page references remain absent rather than being guessed.

## Remaining evidence gaps

- The 1974 NSSDC PDF and its exact pages/entries still need independent retrieval and review.
- The linked NASA Spirit profile could not be retrieved in this audit; Spirit communication
  dates flagged unverified remain so.
- The current ALSEP exhibit does not assert instrument-specific measured discoveries without
  retrieved, claim-level evidence.
- The retrieved NASA 2018 and 2019 pages are useful official sources, but do not replace
  review of the complete technical reports or the original historical catalog.
