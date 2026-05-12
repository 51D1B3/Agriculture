/**
 * Géographie de Labé - Guinée
 * Sous-préfectures et zones agricoles
 * Version: Hackaton 2026
 */

// Sous-préfectures et zones agricoles de Labé
export const LABE_REGIONS = {
  'Labé Centre': {
    label: 'Labé Centre',
    label_pu: 'Labé Koyira',
    subregion: 'Labé',
    lat: 10.9227,
    lng: -9.5821,
    description: 'Zone urbaine principale',
  },
  'Mambia': {
    label: 'Mambia',
    label_pu: 'Mambia',
    subregion: 'Labé',
    lat: 10.8500,
    lng: -9.6000,
    description: 'Zone agricole Mambia',
  },
  'Sanguéya': {
    label: 'Sanguéya',
    label_pu: 'Sankeya',
    subregion: 'Labé',
    lat: 10.9500,
    lng: -9.7000,
    description: 'Zone agricole Sanguéya',
  },
  'Coléah': {
    label: 'Coléah',
    label_pu: 'Kole',
    subregion: 'Labé',
    lat: 10.8000,
    lng: -9.5500,
    description: 'Zone agricole Coléah',
  },
  // Sous-préfecture Lélouma
  'Lélouma': {
    label: 'Lélouma',
    label_pu: 'Leluuma',
    subregion: 'Lélouma (sous-préfecture)',
    lat: 10.7500,
    lng: -9.4500,
    description: 'Sous-préfecture de Lélouma',
  },
  'Loucéah': {
    label: 'Loucéah (Lélouma)',
    label_pu: 'Lousea',
    subregion: 'Lélouma',
    lat: 10.7000,
    lng: -9.4000,
    description: 'Zone agricole à Lélouma',
  },
  // Sous-préfecture Tougué
  'Tougué': {
    label: 'Tougué',
    label_pu: 'Tuge',
    subregion: 'Tougué (sous-préfecture)',
    lat: 10.6500,
    lng: -9.6000,
    description: 'Sous-préfecture de Tougué',
  },
  'Ditinn': {
    label: 'Ditinn (Tougué)',
    label_pu: 'Ditin',
    subregion: 'Tougué',
    lat: 10.6000,
    lng: -9.5500,
    description: 'Zone agricole à Tougué',
  },
  // Sous-préfecture Mali
  'Mali': {
    label: 'Mali',
    label_pu: 'Mali',
    subregion: 'Mali (sous-préfecture)',
    lat: 10.8000,
    lng: -9.8000,
    description: 'Sous-préfecture de Mali',
  },
};

// Tableau pour dropdown (ordre logique)
export const LABE_LOCATIONS_ARRAY = [
  // Labé Centre
  { value: 'Labé Centre', label: 'Labé Centre', category: '📍 Labé Centre' },
  { value: 'Mambia', label: 'Mambia', category: '📍 Labé Centre' },
  { value: 'Sanguéya', label: 'Sanguéya', category: '📍 Labé Centre' },
  { value: 'Coléah', label: 'Coléah', category: '📍 Labé Centre' },
  
  // Lélouma
  { value: 'Lélouma', label: 'Lélouma', category: '🏘️ Lélouma' },
  { value: 'Loucéah', label: 'Loucéah', category: '🏘️ Lélouma' },
  
  // Tougué
  { value: 'Tougué', label: 'Tougué', category: '🏘️ Tougué' },
  { value: 'Ditinn', label: 'Ditinn', category: '🏘️ Tougué' },
  
  // Mali
  { value: 'Mali', label: 'Mali', category: '🏘️ Mali' },
];

// Liste simple pour format existant
export const LABE_LOCATIONS_SIMPLE = [
  'Labé Centre', 'Mambia', 'Sanguéya', 'Coléah',
  'Lélouma', 'Loucéah',
  'Tougué', 'Ditinn',
  'Mali',
];

/**
 * Obtenir les coords GPS d'une zone
 * @param {string} location - Nom de la zone
 * @returns {object} { lat, lng } ou null
 */
export function getLocationCoords(location) {
  const data = LABE_REGIONS[location];
  if (data) return { lat: data.lat, lng: data.lng };
  return null;
}

/**
 * Valider si une localisation est dans Labé
 * @param {string} location - Nom localisation
 * @returns {boolean}
 */
export function isValidLabeLocation(location) {
  return LABE_LOCATIONS_SIMPLE.includes(location);
}

/**
 * Obtenir la sous-préfecture pour une zone
 * @param {string} location - Nom localisation
 * @returns {string} Sous-préfecture
 */
export function getSubregion(location) {
  const data = LABE_REGIONS[location];
  return data ? data.subregion : 'Labé';
}
