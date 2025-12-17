// Google Maps Configuration
export const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'YOUR_GOOGLE_MAPS_API_KEY';

// Medan City coordinates
export const MEDAN_CENTER = {
    lat: 3.5952,
    lng: 98.6722
};

// Default map options
export const DEFAULT_MAP_OPTIONS: google.maps.MapOptions = {
    zoom: 13,
    center: MEDAN_CENTER,
    mapTypeControl: true,
    streetViewControl: true,
    fullscreenControl: true,
    zoomControl: true,
};

// Map container style
export const MAP_CONTAINER_STYLE = {
    width: '100%',
    height: '100%'
};

// Libraries to load
export const GOOGLE_MAPS_LIBRARIES: ("places" | "drawing" | "geometry" | "visualization")[] = ["places"];
