// constantes del servidor

import './env'; // Garantiza que el .env ya esté cargado

export const config = {
  port: Number(process.env.PORT ?? 3000), // Si no hay PORT, usa 3000.
  jwtSecret: process.env.JWT_SECRET ?? '', //  Si no hay JWT_SECRET, se lanza un error más abajo.
};

if (!config.jwtSecret) {  
  // Falla rápido: sin JWT_SECRET el servidor ni arranca. 
  // Es mejor que arrancar y firmar tokens con un secreto vacío (inseguro)
  throw new Error('Falta JWT_SECRET en backend/.env (ver .env.example)'); 
}

// Horas máximas que puede durar una visita abierta; pasado ese tiempo se asume que el alumno salió sin escanear.
export const VISIT_MAX_HOURS = 3;

// Datos globales del check-in: texto de los QR (el mismo para todas las sedes) y zona horaria.
// Las coordenadas y el radio de cada sede están en la tabla Sede.
export const GYM = {
  qr: 'GYMBRO_CHECKIN_V1',
  exitQr: 'GYMBRO_CHECKOUT_V1',
  timeZone: 'America/Argentina/Buenos_Aires',
};
