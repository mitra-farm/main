import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default icon not appearing
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

interface FarmMapProps {
  location: string; // e.g., "latitude, longitude"
}

const FarmMap: React.FC<FarmMapProps> = ({ location }) => {
  const parseLocation = (loc: string) => {
    const parts = loc.split(',').map(part => parseFloat(part.trim()));
    if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
      return [parts[0], parts[1]] as [number, number];
    }
    // Default to a central India location if parsing fails
    return [22.3039, 70.8022];
  };

  const position = parseLocation(location);

  return (
    // @ts-ignore
    <MapContainer center={position as [number, number]} zoom={13} scrollWheelZoom={false} className="h-full w-full rounded-lg">
      <TileLayer
        // @ts-ignore
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position}>
        <Popup>
          Your Farm Location: <br /> {location}
        </Popup>
      </Marker>
    </MapContainer>
  );
};

export default FarmMap;
