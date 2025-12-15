import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet icon issue
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const Map = ({ properties, center = [51.505, -0.09], zoom = 13 }) => {
    return (
        <MapContainer center={center} zoom={zoom} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {properties.map(property => (
                <Marker
                    key={property.id}
                    position={[property.location.coordinates[1], property.location.coordinates[0]]}
                >
                    <Popup>
                        <strong>{property.name}</strong><br />
                        {property.address}<br />
                        <a href={`/properties/${property.id}`}>View Details</a>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
};

export default Map;
