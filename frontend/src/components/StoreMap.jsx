import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './StoreMap.css';

// Фикс для иконок Leaflet
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

function StoreMap({ location }) {
  if (!location) {
    return <div className="loading">Загрузка карты...</div>;
  }

  const { name, address, coordinates } = location;

  const openNavigation = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${coordinates.lat},${coordinates.lng}`;
    window.open(url, '_blank');
  };

  return (
    <div className="store-map">
      <div className="store-info">
        <h2>{name}</h2>
        <p className="store-address">📍 {address}</p>
        <button className="navigate-btn" onClick={openNavigation}>
          🧭 Построить маршрут
        </button>
      </div>
      
      <MapContainer 
        center={[coordinates.lat, coordinates.lng]} 
        zoom={15} 
        style={{ height: '400px', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[coordinates.lat, coordinates.lng]}>
          <Popup>
            <strong>{name}</strong><br />
            {address}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default StoreMap;