import { useMemo } from 'react'
import { MapContainer, TileLayer, Marker } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import FadeIn from '../FadeIn/FadeIn'
import './GettingThere.css'

const PIN_LABEL = {
  main: 'Event',
  parking: 'Parking',
  transit: 'Light rail',
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]))
}

function makePinIcon(pin) {
  const size = pin.kind === 'main' ? 20 : 14
  const html = `
    <span class="gth-pin gth-pin--${pin.kind}">
      <span class="gth-pin__label${pin.kind === 'main' ? ' gth-pin__label--main' : ''}">${escapeHtml(pin.label)}</span>
      <span class="gth-pin__sq" style="width:${size}px;height:${size}px"></span>
    </span>
  `
  return L.divIcon({ className: 'gth-div-icon', html, iconSize: [0, 0] })
}

function RouteCard({ route }) {
  const toneClass = `gth-tag--${route.tone}`
  return (
    <FadeIn as="div" className="gth-route">
      <div className="gth-route__head">
        <h3 className="gth-route__title">{route.title}</h3>
        <span className={`gth-tag mono ${toneClass}`}>{route.tag}</span>
      </div>
      <ul className="gth-route__lines">
        {route.lines.map((line) => (
          <li key={line.text} className="gth-route__line">
            <span className="gth-route__text">{line.text}</span>
            {line.meta && <span className="gth-route__meta mono">{line.meta}</span>}
          </li>
        ))}
      </ul>
    </FadeIn>
  )
}

export default function GettingThere({
  id,
  title,
  address,
  pins,
  routes,
  mapAriaLabel = 'Map of the venue, parking and light rail stations',
}) {
  const bounds = useMemo(() => pins.map((p) => [p.lat, p.lng]), [pins])

  return (
    <section id={id} className="section gth-section">
      <div className="wrap">
        <FadeIn as="div" className="gth-header">
          <h2 className="section-title">Getting <span className="accent">to the HUB</span></h2>
          <span className="mono gth-address">{address}</span>
        </FadeIn>

        <div className="gth-grid">
          <FadeIn
            as="div"
            className="gth-map-wrap"
            role="region"
            aria-label={mapAriaLabel}
          >
            <MapContainer
              bounds={bounds}
              boundsOptions={{ padding: [40, 40] }}
              scrollWheelZoom={false}
              className="gth-map"
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              {pins.map((pin) => (
                <Marker key={pin.label} position={[pin.lat, pin.lng]} icon={makePinIcon(pin)} />
              ))}
            </MapContainer>
            <div className="gth-legend mono" aria-hidden="true">
              <span className="gth-legend__item"><i className="gth-legend__dot gth-legend__dot--main" />{PIN_LABEL.main}</span>
              <span className="gth-legend__item"><i className="gth-legend__dot gth-legend__dot--parking" />{PIN_LABEL.parking}</span>
              <span className="gth-legend__item"><i className="gth-legend__dot gth-legend__dot--transit" />{PIN_LABEL.transit}</span>
            </div>
          </FadeIn>

          <div className="gth-routes">
            {routes.map((route) => (
              <RouteCard key={route.title} route={route} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
