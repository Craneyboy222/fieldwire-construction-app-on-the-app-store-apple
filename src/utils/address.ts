/* Address utilities */

import axios from 'axios';

export const geocodeAddress = async (address: string): Promise<{ lat: number, lng: number }> => {
  try {
    const response = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json`, {
      params: {
        address,
        key: process.env.GOOGLE_MAPS_API_KEY
      }
    });
    if (response.data.results.length > 0) {
      const location = response.data.results[0].geometry.location;
      return { lat: location.lat, lng: location.lng };
    } else {
      throw new Error('No results found');
    }
  } catch (error) {
    console.error('Geocode error:', error);
    throw new Error('Failed to geocode address');
  }
};