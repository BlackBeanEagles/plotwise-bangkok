# Plotwise Bangkok

Built by **Hridya Jain** ([BlackBeanEagles](https://github.com/BlackBeanEagles)) as a solo project.

A live browser development-feasibility studio for Bangkok's **ย.4 (Yor.4)** zone. Draw an irregular plot, declare its road frontage and legal right-of-way, and compare two polygon-based 3D massing options in real OpenStreetMap site context.

Live tool: https://blackbeaneagles.github.io/plotwise-bangkok/

Application: https://blackbeaneagles.github.io/plotwise-bangkok/submission.html

GitHub Pages publishes the `docs/` directory on `main`. After source changes, run `npm run prepare:pages`, then commit and push the updated source and `docs/` output.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

```sh
npm test
npm run build
npm run preview
```

No API keys or account are required. Geometry calculations run locally. Internet access is needed for public map tiles, glyphs and fonts. The checked-in lockfile makes dependency installation reproducible.

## Use

1. Explore the illustrative plot, select an L-shaped or narrow example, import a GeoJSON Polygon, or draw a plot on the map.
2. Drag numbered vertices to edit. A self-intersecting outline is rejected without losing the editable vertices.
3. Click a boundary or select it from the frontage list. Enter the **legal public road ROW**, not the pavement width.
4. Choose residential or office use, storeys and floor height. Floor height plus a 1m roof allowance must fit under 22.5m.
5. Confirm the actual parcel's ย.4 zoning using official sources. The demo outline is not a cadastral or zoning determination.
6. Compare both designs, inspect individual checks, view floor areas and review envelope rules. Export the actual polygons, full-precision floor areas, inputs, checks and source references as JSON.

Map controls include plan/3D view, orbit, zoom, fit-to-plot, envelope visibility and context visibility. Drawing uses clicks to add vertices, Backspace to undo and Escape to cancel.

## Calculation model

`src/engine.js` is independent of React and MapLibre. Coordinates are projected into a local metre plane at the plot centroid. Clipper performs polygon offsets and intersections at 1mm integer precision. Concavities are retained; offsets may produce disconnected islands. Each concept uses the largest connected island, with every upper floor contained in the floor below.

The local envelope intersects boundary offsets, a conservative full-width front clearance, the road setback, and the road-dependent height half-plane. Every floor is clipped at its roof elevation; the top includes a 1m roof/parapet reserve. GFA is the sum of actual clipped floor polygons. FAR, land-use caps, uncovered plot area and OSR constrain the designs as separate global budgets. The translucent envelope is a geometric limit, not an entitlement to fill its entire volume.

The compact option favours larger equal floor plates. The stepped option reserves a deeper front garden and steps upper floors back. The SVG thumbnails are projected from the same floor geometry used by the map and export.

### Implemented rules

- 2013 Bangkok plan, Clause 11, ย.4: FAR 3; OSR 10% of GFA; at least half the minimum OSR open space reserved as permeable landscape.
- Residential uncovered ground: at least 30% of plot; office: at least 10%.
- Residential cap: 2,000m² where ROW <10m; up to 10,000m² where ROW ≥10m, with the model strictly capped at 9,999m² to remain below the extra-large threshold.
- Office operating-area caps: 300m² below 12m ROW; 500m² at 12–<16m; 1,000m² at ≥16m. Model GFA is a conservative proxy for operating area.
- Road setback: 6m from centreline for ROW <10m; ROW/10 from the near road boundary at 10–20m; 2m above 20m.
- Front open space: a conservative full-width 6m strip through three storeys, 12m above three, reserving rather than fully designing BMA52(6) access.
- Boundary clearance: 3m for three or more storeys or height above 9m; 2m for the smaller two-storey case.
- Height at each point ≤2 × perpendicular distance to the opposite public-road boundary.

### Sources and legal status

Official Thai law controls. The 2026 selective amendment was reviewed; the separate fourth comprehensive-plan revision is treated as a draft.

- [Official 2013 Bangkok plan](https://webportal.bangkok.go.th/public/user_files_editor/75/basic_info/Laws/03_Yota/MinReg_Pungmueng_2556.pdf), Clauses 4 and 11.
- [Official BMA Building Control Ordinance 2001](https://webportal.bangkok.go.th/upload/user/00000075/about_us/O6/Tedsakij/Legis_BKK_Building_2544.pdf), Clauses 49–55.
- [MR55 English compilation](https://www.iibh.org/kijun/pdf/Thai_02_MRs.pdf), Clauses 41, 42, 44 and 50; translation used for cross-checking.
- [March 2026 plan amendment](https://download.asa.or.th/03media/04law/cpa/bb69-bma.pdf).
- [Official Lat Phrao district zoning map](https://cityplangis.bangkok.go.th/cpdPortal/wp-content/uploads/2019/08/1038.pdf).
- [BMA fourth-revision procedural tracker](https://policy.bangkok.go.th/plans70/frontend/web/index.php?ID=60017&r=site/projectviewun).

## Real-site data

MapLibre GL JS renders roads from public OpenFreeMap/OpenMapTiles data and surrounding buildings from the Overture Maps 2026-11-18.0 PMTiles release. Buildings and roads are real mapped features, not procedural context. Reported heights are preferred; otherwise num_floors ×3.1m is used, falling back to 6.2m when both are absent. These heights are not survey data. PMTiles streams only visible tiles using HTTP range requests, so the global archive is never downloaded. The selected road strip is a user-declared ROW, not an automatic road-width measurement. Existing buildings wholly within the proposal polygon are hidden for the redevelopment study. Partly intersecting buildings remain visible to expose context conflicts.

Map data © Overture Maps Foundation, OpenStreetMap contributors, OpenMapTiles and OpenFreeMap. [Overture attribution and licensing](https://docs.overturemaps.org/attribution/) applies to the building data. Source providers retain their licenses. The app retains the basemap attribution control.

## Explicit boundaries

This is a preliminary geometric study, not a building permit determination. It supports simple exterior plot rings in Bangkok, one selected straight public-road frontage, two building uses, height ≤22.5m and GFA <10,000m². GeoJSON holes and MultiPolygons are rejected explicitly. Waterway-adjacent sites are blocked because canal/river/lake setbacks require additional inputs.

Automatic cadastral/zoning verification, transit exceptions, FAR bonuses, parking layouts, access and fire-tender turning, EIA, easements, neighbouring-building separation, rooftop equipment beyond the reserved metre, structures, drainage, detailed unit plans and permit-specific area exclusions are not modelled. The narrow-site viability check only requires two plates of at least 16m²; it does not prove a commercially or architecturally viable layout.

## Validation

20 Node tests cover metre-based areas, concave/disconnected offsets, reversed winding, boundary/storey rules, road/use thresholds, narrow empty envelopes, self-intersections, invalid coordinates, roof-height limits, waterway exclusion, closed geographic exports and 30 varied angular/concave plots. All actual floor areas are checked against global budgets and road-height constraints. Manual browser QA covers real map rendering and live changes to plot shape and road width.

## Architecture

- React 19 and Vite: static build, browser-local state and export.
- Clipper: integer polygon offset/intersection engine.
- MapLibre GL JS: WebGL map, true polygon extrusions and vector context.
- LocalStorage: persists only site inputs on the visitor's device; no server database, credentials, or application personal data.

The hiring application's private access key and original résumé file remain outside this repository. At the author's request, `public/submission.html` contains a public read-only application copy for review, including the supplied professional contact details and links.
