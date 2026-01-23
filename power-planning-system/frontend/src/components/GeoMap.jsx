import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const GeoMap = ({ locations = [], center = [20.5937, 78.9629], zoom = 5 }) => {
  const [markerLocations, setMarkerLocations] = useState(locations);

  useEffect(() => {
    setMarkerLocations(locations);
  }, [locations]);

  return (
    <MapContainer center={center} zoom={zoom} style={{ height: '400px', borderRadius: '8px' }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {markerLocations.map((location, index) => (
        <Marker
          key={index}
          position={[location.latitude, location.longitude]}
        >
          <Popup>
            <div>
              <h4>{location.location_name || location.area_name}</h4>
              {location.resource_type && <p>Type: {location.resource_type}</p>}
              {location.capacity_mw && <p>Capacity: {location.capacity_mw} MW</p>}
              {location.suitability_score && <p>Suitability: {location.suitability_score.toFixed(1)}/100</p>}
              {location.region && <p>Region: {location.region}</p>}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default GeoMap;
