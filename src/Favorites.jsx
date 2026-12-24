
import React from 'react'
import { Link } from 'react-router-dom'
import { services } from './services'
import ServiceCard from './ServiceCard'

export default function Favorites({ favorites, onToggleFavorite }) {
  const favoriteServices = services.filter(service =>
    favorites.some(id => String(id) === String(service.id))
  )

  return <>
    <h1>Servicii favorite</h1>
    <p>Servicii salvate: {favoriteServices.length}</p>

    {!favoriteServices.length ? (
      <>
        <p>Nu ai niciun serviciu în lista de favorite.</p>
        <Link to="/">Vezi catalogul de servicii</Link>
      </>
    ) : (
      <div className="grid">
        {favoriteServices.map(service => (
          <ServiceCard
            key={service.id}
            service={service}
            isFavorite={true}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    )}
  </>
}
