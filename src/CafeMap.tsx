import { useEffect, useRef } from 'react'
import type { Map } from 'leaflet'
import 'leaflet/dist/leaflet.css'

const cafePosition: [number, number] = [51.760905, 55.21133]

export function CafeMap() {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = mapRef.current
    if (!container) return

    let activeMap: Map | undefined
    let disposed = false
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()

      void import('leaflet').then(leaflet => {
        if (disposed) return

        activeMap = leaflet.map(container, {
          scrollWheelZoom: false,
          dragging: !window.matchMedia('(pointer: coarse)').matches,
          zoomControl: false,
        }).setView(cafePosition, 17)
        activeMap.attributionControl.setPrefix(false)

        leaflet.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(activeMap)

        leaflet.control.zoom({
          zoomInTitle: 'Увеличить масштаб',
          zoomOutTitle: 'Уменьшить масштаб',
        }).addTo(activeMap)

        leaflet.marker(cafePosition, {
          title: 'Вкусно в квадрате',
          icon: leaflet.divIcon({
            className: 'cafe-map__pin',
            iconSize: [24, 24],
            iconAnchor: [12, 21],
            popupAnchor: [0, -23],
          }),
        }).addTo(activeMap).bindPopup('Вкусно в квадрате<br>ул. Ильи Глазунова, 3/1')
      })
    }, { rootMargin: '160px' })
    observer.observe(container)

    return () => {
      disposed = true
      observer.disconnect()
      activeMap?.remove()
    }
  }, [])

  return <div className="home-visit__map-viewport" ref={mapRef} role="region" aria-label="Интерактивная карта района кофейни" />
}
