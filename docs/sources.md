# Scientific source register

SPACE LEGACY uses source records in `src/data/sources.json` and claim-to-source links in
`src/data/claims.json`. Access status describes what the project could retrieve; a working
URL alone is not evidence that a claim is correct. The classifications below describe the
source's role for the cited claim, not a blanket endorsement of every statement on the page.

## Source review

| Source | Classification and use | Access and limitation |
| --- | --- | --- |
| [NASA GSFC Lunar Laser Ranging](https://science.gsfc.nasa.gov/solarsystem/planetarysystems/projects/605/) | Official NASA project overview; secondary summary for the continuing lunar laser-ranging program. | Retrieved and used only for statements directly present on the project page. |
| [NASA: Retroreflectors from Apollo and Mars](https://www.nasa.gov/image-article/retroreflectors-from-apollo-mars/) | Official NASA explanatory article; secondary context and image attribution where the image record is explicit. | Retrieved. Image references are included only when the page directly identifies them. |
| [NTRS 2018 ALSEP report, 20180008613](https://ntrs.nasa.gov/archive/nasa/casi.ntrs.gov/20180008613.pdf) | NASA technical report; primary technical publication for statements explicitly supported by the report. | Report record/abstract was available; the complete PDF content was not independently reviewed in this audit. |
| [NTRS 1979 ALSEP termination report, 19790014808](https://ntrs.nasa.gov/archive/nasa/casi.ntrs.gov/19790014808.pdf) | NASA technical report; primary technical publication for the documented shutdown history. | Report record/abstract was available; the complete PDF content was not independently reviewed in this audit. |
| [NASA History Office: Apollo 18–31 ALSEP arrays and status](https://www.nasa.gov/wp-content/uploads/static/history/SP-4029/Apollo_18-31_ALSEP_Arrays_and_Status.htm) | Official NASA historical compilation; secondary historical reference for array deployment and status. | Retrieved where accessible. It is not treated as an instrument-level measurement archive. |
| [NASA: First Apollo Lunar Surface Experiment Package accepted](https://www.nasa.gov/history/50-years-ago-first-apollo-lunar-surface-experiment-package-accepted/) | Official NASA retrospective history article; secondary source for the stated ALSEP experiment purposes and broad science-return summary. | Retrieved. It supports the added component-purpose claims, not detailed instrument-specific measurement results. |
| [NASA: Opportunity mission comes to an end](https://www.nasa.gov/news-release/nasas-record-setting-opportunity-rover-mission-on-mars-comes-to-end/) | Official NASA mission-ending announcement; primary for NASA's 2019 termination announcement and a secondary summary of earlier mission events. | Retrieved. Used for Opportunity's reported last communication and mission-end announcement. |
| [NSSDC Apollo 11 information](https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo11info.html) | NASA NSSDC mission page; intended as a record-level reference for Apollo 11. | The page could not be retrieved by the available research service. No record-specific claim was verified from it in this audit. |
| [NASA Science: Spirit](https://science.nasa.gov/mission/mer-spirit/) and [NASA Science: Opportunity](https://science.nasa.gov/mission/mer-opportunity/) | Official NASA mission profiles; intended as mission-history references. | The profiles could not be retrieved by the available research service. Spirit facts dependent on the profile remain flagged unverified. |
| [NSSDC 74-15d, Data Catalog of Satellite Experiments — Planetology, Supplement No. 2d (December 1974)](https://ntrs.nasa.gov/api/citations/19750007503/downloads/19750007503.pdf) | Historical NSSDC catalog; a primary historical catalog for the entries it contains, if verified against the document. | The PDF could not be retrieved. The supplied identifiers are stored as historical, unverified references; `claimsSupported` is empty and no page references are asserted. |

## Historical NSSDC identifiers

The Stage 3E data records include the following identifiers supplied in the project brief and
associated with the 1974 catalog source:

| Catalog entity | Historical identifier | Data relationship | Verification state |
| --- | --- | --- | --- |
| Apollo 11 LM/EASEP package | `69-059C` | Package identifier on the Apollo 11 mission record | URL-provided; catalog entry not retrieved |
| Apollo 11 Laser Ranging Retroreflector | `69-059C-04` | Experiment identifier on the retroreflector artifact; parent package `69-059C` | URL-provided; catalog entry not retrieved |
| Apollo 12 LM/ALSEP package | `69-099C` | Package identifier on the Apollo 12 mission record | URL-provided; catalog entry not retrieved |
| Apollo 14 LM/ALSEP package | `71-008C` | Package identifier on the Apollo 14 mission record | URL-provided; catalog entry not retrieved |
| Apollo 15 LM/ALSEP package | `71-063C` | Package identifier on the Apollo 15 mission record | URL-provided; catalog entry not retrieved |
| Apollo 16 LM/ALSEP package | `72-031C` | Package identifier on the Apollo 16 mission record | URL-provided; catalog entry not retrieved |
| Apollo 17 LM/ALSEP package | `72-096C` | Package identifier on the Apollo 17 mission record | URL-provided; catalog entry not retrieved |

These are historical catalog identifiers, not evidence of present-day operation. The Apollo 11
EASEP package is not classified as ALSEP, and its retroreflector experiment is not classified as
an ALSEP component. Catalog page/entry locations remain unknown until the PDF can be examined.
No modern NSSDC API integration is claimed.

## Audit notes and unresolved access

- The Apollo 11 NSSDC page and 1974 catalog PDF were not retrievable during this audit. Their
  record-level contents and exact catalog pages therefore remain unverified.
- The six new ALSEP claims are limited to experiment purpose, power-system context, and NASA's
  broad statement about science return. No instrument-specific measurement result was added
  without a source that directly supports it.
- Spirit's last-communication month and the exact date NASA ended contact attempts remain
  unverified in the current data. NASA's Spirit profile was not retrieved, so the existing
  verification flags have been preserved.
- Opportunity's June 10, 2018 last communication and February 13, 2019 mission-ending
  announcement are supported by NASA's retrieved 2019 release. A mission-ending announcement
  does not establish when the hardware physically disappeared or was removed.
- A source access failure is recorded as a limitation, not treated as support for or against a
  claim. Claims keep their own verification notes and source links.
