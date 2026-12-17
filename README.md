# Aramestan · آرامستان

[Open the bilingual atlas](https://ehsanbz.github.io/aramestan/)

A selection of notable Iranians who died and were buried outside present-day Iran in the 300 years ending in December 2026. Dates are Gregorian. The earliest entry has an uncertain death year. Interred ashes are included. City markers locate the general area only.

## Contributing

Open an issue with Persian and English names, date of death, death location, burial location and reliable references for both places. Corrections are welcome. Each profile links to its sources. In people.js short source identifiers point to Encyclopaedia Iranica articles.

## Development

Open index.html directly. No build, third-party map service or API key is required. GitHub Pages serves the main branch root.

The map uses [Natural Earth](https://www.naturalearthdata.com/) public-domain data via [world-atlas](https://github.com/topojson/world-atlas) countries-50m. assets/map.js wraps the original topology in a JavaScript constant for offline use. The assets directory includes D3 v7, TopoJSON Client v3 and Vazirmatn with their licenses.

The interface takes inspiration from [Mapbox's Store Locator](https://github.com/mapbox/StoreLocatorTemplate), [Leaflet Sidebar](https://github.com/noerw/leaflet-sidebar-v2) and [D3's zoom example](https://observablehq.com/@d3/zoom-to-bounding-box).
