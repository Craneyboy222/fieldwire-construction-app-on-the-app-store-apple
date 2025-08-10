import React from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

interface MapProps {
  center: {
    lat: number;
    lng: number;
  };
  zoom: number;
}

const containerStyle = {
  width: '100%',
  height: '400px'
};

const Map: React.FC<MapProps> = ({ center, zoom }) => {
  return (
    <LoadScript googleMapsApiKey="YOUR_API_KEY">
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={zoom} aria-label="Google Map">
        <Marker position={center} />
      </GoogleMap>
    </LoadScript>
  );
};

export default Map;
