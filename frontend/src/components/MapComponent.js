import React from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Correction icône Leaflet (bug connu)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

/**
 * Composant carte Leaflet pour afficher produits/producteur
 * Props:
 *  - lat, lng: coordonnées (optionnel - utilise coords produit par défaut)
 *  - productName: nom du produit
 *  - sellerName: nom du vendeur
 *  - localisation: localisation text
 */
export default function MapComponent({ lat, lng, productName, sellerName, localisation }) {
  const mapRef = React.useRef(null);
  const mapInstance = React.useRef(null);
  const markerRef = React.useRef(null);

  // Coordonnées par défaut (Labé, Guinée)
  const defaultLat = 10.9227;
  const defaultLng = -9.5821;
  
  const markerLat = lat || defaultLat;
  const markerLng = lng || defaultLng;

  React.useEffect(() => {
    if (!mapRef.current) return;

    // Initialiser la carte
    if (!mapInstance.current) {
      mapInstance.current = L.map(mapRef.current).setView([markerLat, markerLng], 10);

      // Ajouter les tiles OpenStreetMap
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(mapInstance.current);
    }

    // Mettre à jour la vue et le marqueur
    if (mapInstance.current) {
      mapInstance.current.setView([markerLat, markerLng], 10);

      // Supprimer ancien marqueur
      if (markerRef.current) {
        mapInstance.current.removeLayer(markerRef.current);
      }

      // Ajouter nouveau marqueur
      const popup = `<div style="text-align: center;">
        <strong>${productName || 'Produit'}</strong>
        <br/>
        <small>📍 ${localisation || 'Labé'}</small>
        <br/>
        <small>${sellerName || 'Vendeur'}</small>
      </div>`;

      markerRef.current = L.marker([markerLat, markerLng])
        .addTo(mapInstance.current)
        .bindPopup(popup)
        .openPopup();
    }

    // Nettoyage
    return () => {
      // Garder la carte pour mise à jour future
    };
  }, [markerLat, markerLng, productName, sellerName, localisation]);

  return (
    <div style={{
      width: '100%',
      height: '300px',
      borderRadius: '8px',
      overflow: 'hidden',
      border: '1px solid #e0e0e0',
      marginTop: '20px',
    }}>
      <div
        ref={mapRef}
        style={{
          width: '100%',
          height: '100%',
        }}
      />
    </div>
  );
}
