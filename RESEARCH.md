# Bangkok feasibility rule research

Research date: 5 December 2026. Technical research notes; not the candidate's application one-pager.

## Chosen ruleset: Yor.4 / ย.๔

[Official 2013 Bangkok plan PDF](https://webportal.bangkok.go.th/public/user_files_editor/75/basic_info/Laws/03_Yota/MinReg_Pungmueng_2556.pdf), clause 11, printed pages 16–20 (PDF indices 15–19):

- Low-density residential; FAR 3; uncovered open space/GFA >=10%; at least half the open area permeable for planting.
- Aggregate residential GFA: <=2,000m² generally; >2,000..10,000m² requires public road right-of-way >=10m or proximity within500m of mass-transit station; public low-income exceptions exist.
- Ordinary office OPERATING area: <=300m² generally; >300..500m² requires ROW>=12m or transit proximity; >500..1,000m² requires ROW>=16m or transit proximity. Research-office exceptions differ.
- Clause4 defines FAR over all floors/buildings; OSR denominator is GFA, not plot area.

Implementation recommendation: do not apply transit exceptions without verified station geometry/eligibility. Treat GFA as a conservative proxy for office operating area, visibly label that assumption. These recommendations intentionally avoid special exemptions and FAR bonuses.

## Building envelope

[Official Bangkok Building Control Ordinance 2001 PDF](https://webportal.bangkok.go.th/upload/user/00000075/about_us/O6/Tedsakij/Legis_BKK_Building_2544.pdf), printed pages14–16 (PDF indices13–15):

- Clause49: height at each point <=2 × perpendicular distance to opposite boundary of nearest public road.
- Clause50 general applicable-building road setback: ROW<10m =>6m from centerline; ROW10–20m =>ROW/10 from near road boundary; ROW>20m =>2m. Small residential exemptions exist.
- Clause52(1),(2): residential uncovered area >=30% plot; nonresidential >=10% plot.
- Clause52(6): front clear width6m through3storeys,12m above3, subject to contiguous perimeter and6m access connection requirements; residential exemptions are conditional.
- Clause54: private-boundary openings/balconies2m through second floor or9m;3m from third floor or above9m.
- Clause55: all-round clear space1m through15m;2m above15m (small-house exception).

Conservative geometry recommendation: reserve the full front strip of6/12m rather than assuming the shorter qualifying perimeter provision; use3m private-boundary clearance throughout a multi-storey mass. This sacrifices some legal capacity but is explicit and avoids incorrectly greenlighting an undersetback design. At floor elevation h, clip against the road height plane and setbacks, then sum actual floor polygons. A single extruded footprint times floor count misses stepped floor areas.

## National regulations / scope boundary

[JICA/IIIBH English compilation of ministerial regulations](https://www.iibh.org/kijun/pdf/Thai_02_MRs.pdf), MR55 clauses41,44,50 (PDF pp79–80), corroborates road setback, height plane and2/3m opening clearances. It is a2008 translation compilation, not an authoritative current consolidated code.

Recommendation: cap the selected study scope below23m and below10,000m² total GFA so that high-rise/extra-large conditions are not silently assumed solved. Seven3m floors plus1.5m rooftop/parapet allowance gives22.5m. Rooftop structures must be included when testing the height plane. Disallow higher requested designs rather than merely truncating their visible geometry.

MR55 clause42 also requires water-boundary setbacks: public river/canal/ditch narrower than10m =>3m; width>=10m =>6m; large lake/swamp/sea =>12m. The same wording appears in the [official BMA eastern-canals study, printed4-11/PDF74](https://webportal.bangkok.go.th/public/user_files_editor/354/%E0%B8%B7study/69/NewFolder/1.%E0%B8%A3%E0%B8%B2%E0%B8%A2%E0%B8%87%E0%B8%B2%E0%B8%99%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%A8%E0%B8%B6%E0%B8%81%E0%B8%A9%E0%B8%B2%E0%B8%84%E0%B8%A5%E0%B8%AD%E0%B8%87%E0%B9%83%E0%B8%99%E0%B8%9D%E0%B8%B1%E0%B9%88%E0%B8%87%E0%B8%95%E0%B8%B0%E0%B8%A7%E0%B8%B1%E0%B8%99%E0%B8%AD%E0%B8%AD%E0%B8%81%E0%B8%82%E0%B8%AD%E0%B8%87%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87.pdf#page=74). Recommendation: either model a verified water boundary separately, or block the current assessment for water-adjacent plots and ask for professional review. A generic3m side setback does not cover every canal.

## Current-plan check

[Official BMA 4th-revision tracker](https://policy.bangkok.go.th/plans70/frontend/web/index.php?ID=60017&r=site/projectviewun) records public display/objection period10August–9November2026. This is a draft-plan procedural milestone, not enactment.

[Gazette ordinance of13March2026, ASA mirror](https://download.asa.or.th/03media/04law/cpa/bb69-bma.pdf) makes selective amendments to the2013 plan, chiefly factory permissions and public healthcare. The reviewed amendment does not replace the cited Yor4 condo/ordinary-office thresholds. The2026 PDF text encoding is damaged; its title/date and amendment targets were cross-checked against indexed Gazette snippets. The full revision should not be presented as enacted.

Recommended user-visible label: '2013 Bangkok plan, 2026 amendment reviewed; preliminary massing study'. Do not claim a permit determination or complete legal compliance.

## Geographic verification

[Official district-map index](https://webportal.bangkok.go.th/public/cpud/page/sub/22628).

[Official Lat Phrao district zoning PDF](https://cityplangis.bangkok.go.th/cpdPortal/wp-content/uploads/2019/08/1038.pdf) is indexed and text-readable through web tools, but direct HTTP/HTTPS downloads reset their connection in this session. It includes Yor4-21, Lat Phrao Wang Hin and Chokchai4. Exact point-in-zone geometry has NOT been verified. An unrelated third-party Udon Thani zoning site should not be used as Bangkok zoning data.

Use a manual Yor4 confirmation with a link to the official zoning checker, not an invented bounding polygon. A default plot is an illustrative study parcel within real geographic context, not a surveyed cadastral property. Do not say a particular coordinate is verified Yor4 until it is checked against authoritative map geometry.

Verified neighborhood anchor: [Net Sai Apartment listing](https://www.yellowpages.co.th/profile/%E0%B9%80%E0%B8%99%E0%B8%95%E0%B8%A3%E0%B8%97%E0%B8%A3%E0%B8%B2%E0%B8%A2%E0%B8%AD%E0%B8%9E%E0%B8%B2%E0%B8%A3%E0%B9%8C%E0%B8%97%E0%B9%80%E0%B8%A1%E0%B8%99%E0%B8%97%E0%B9%8C-nagi4s) explicitly prints Lat Phrao Wang Hin4 address and13.80447,100.59566. This supports neighborhood geography only, not a legal zone check or available building site. [Longdo](https://map.longdo.com/poilist/26?page=1535) also lists7-Eleven Ladprao Wanghin4, ID A10895503. Do not imply the apartment parcel is vacant.

## Explicit omissions to retain in the product

Parking, EIA, fire/egress and internal circulation design, drainage/flood/storage, heritage/aviation overlays, waterways and infrastructure easements, title boundaries, multiple-road special cases, and exact FAR exemptions/bonuses are not assessed by this geometric subset. Actual road ROW must be user-confirmed: OSM carriageway width is not legal right-of-way. No automated zone verification is currently supported.

## Meaningful checks for the implementation

- Narrow and concave plots can have empty/disconnected insets; do not bridge gaps or fill concavities.
- Reverse polygon winding must not invert setbacks or height plane.
- OSR>=10%GFA and residential open>=30%plot are simultaneous constraints.
- Office road thresholds are12/16m; condo threshold is10m.
- Upper-floor clipping must make height-plane changes visible.
- Include parapet height when checking maximum height and the road plane.
- Actual floor polygons, exported floor schedule and displayed total GFA must agree.
- Public checks must distinguish implemented-rule pass from unassessed requirements.
