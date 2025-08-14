import React, { useState, useEffect } from 'react';

const GOOGLE_MAPS_API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY'; // Replace with your API key

const ComplaintMap = ({ onLocationSelect }) => {
  const [location, setLocation] = useState({ lat: '', lng: '' });
  const [mapLoaded, setMapLoaded] = useState(false);

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          onLocationSelect({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        () => alert('Unable to retrieve your location')
      );
    } else {
      alert('Geolocation is not supported');
    }
  };

  useEffect(() => {
    if (location.lat && location.lng && window.google) {
      const map = new window.google.maps.Map(document.getElementById('complaint-map'), {
        center: { lat: Number(location.lat), lng: Number(location.lng) },
        zoom: 15
      });
      new window.google.maps.Marker({ position: { lat: Number(location.lat), lng: Number(location.lng) }, map });
      setMapLoaded(true);
    }
  }, [location]);

  useEffect(() => {
    if (!window.google) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}`;
      script.async = true;
      script.onload = () => setMapLoaded(true);
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div style={{ marginBottom: 16 }}>
      <button type="button" onClick={handleGetLocation} style={{ padding: '6px 12px', borderRadius: 4, background: '#2563eb', color: '#fff', border: 'none', marginBottom: 8 }}>
        Pin My Location
      </button>
      {location.lat && location.lng && (
        <>
          <div id="complaint-map" style={{ width: '100%', height: 250, borderRadius: 8, border: '1px solid #e5e7eb', marginBottom: 8 }}></div>
          <div style={{ marginTop: 8 }}>
            <span>Latitude: {location.lat}</span><br />
            <span>Longitude: {location.lng}</span>
          </div>
        </>
      )}
    </div>
  );
};

export default ComplaintMap;
