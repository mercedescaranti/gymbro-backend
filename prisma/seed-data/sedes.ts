// Sedes del gimnasio (tabla Sede). Nombres y direcciones de las sedes 2 y 3 son de la UCA.
// Coordenadas: sede 1 conservada de la configuración original; sede 2 geocodificada con
// OpenStreetMap (Nominatim); sede 3 copiada del pin de Google Maps. Todas son aproximadas
// y se pueden ajustar. Radio de 2000 m en todas, TEMPORAL para probar desde casa (el valor real es 150). No se superponen: están a cientos de km.
export const sedes = [
  {
    id: 1,
    name: 'UCA Puerto Madero',
    address: 'Av. Alicia Moreau de Justo 1300, CABA',
    latitude: -34.6127955,
    longitude: -58.3661936,
    radiusMeters: 2000,
  },
  {
    id: 2,
    name: 'UCA Sede Mendoza',
    address: 'Uruguay 750, Godoy Cruz, Mendoza',
    // https://www.google.com/maps/search/?api=1&query=UCA+Uruguay+750+Godoy+Cruz+Mendoza
    latitude: -32.9337381,
    longitude: -68.8523097,
    radiusMeters: 2000,
  },
  {
    id: 3,
    name: 'UCA Sede Paraná',
    address: 'Buenos Aires 249, Paraná, Entre Ríos',
    // https://www.google.com/maps/search/?api=1&query=UCA+Buenos+Aires+249+Parana+Entre+Rios
    latitude: -31.728723913488828,
    longitude: -60.530659857765905,
    radiusMeters: 2000,
  },
];
