// Visitas al gimnasio de prueba (tabla GymVisit: entrada y salida de cada alumno).
// Se calculan relativas al momento de correr el seed, así "los activos" siempre tienen sentido
// (si fueran fechas fijas, las entradas abiertas quedarían vencidas a las 3 horas).
export type GymVisitSeed = {
  userId: number;
  sedeId: number; // obligatorio: toda visita pertenece a una sede
  enteredAt: Date;
  exitedAt: Date | null;
};

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export function buildGymVisits(now: Date = new Date()): GymVisitSeed[] {
  const ago = (ms: number) => new Date(now.getTime() - ms);
  // Visita ya terminada en la sede `sedeId`: entró hace `daysAgo` días y se quedó `minutes` minutos.
  const done = (userId: number, sedeId: number, daysAgo: number, minutes: number): GymVisitSeed => {
    const enteredAt = ago(daysAgo * DAY);
    return { userId, sedeId, enteredAt, exitedAt: new Date(enteredAt.getTime() + minutes * MINUTE) };
  };

  return [
    // Historial cerrado (entró y escaneó la salida). Alumnos repartidos entre las 3 sedes:
    // sede 1: 2, 3, 4, 6 | sede 2: 7, 9, 10 | sede 3: 8, 11, 12
    done(2, 1, 1, 75),
    done(2, 1, 3, 90),
    done(2, 1, 5, 60),
    done(2, 1, 8, 80),
    done(3, 1, 1, 65),
    done(3, 1, 2, 70),
    done(3, 1, 4, 95),
    done(4, 1, 2, 55),
    done(4, 1, 6, 85),
    done(6, 1, 1, 100),
    done(6, 1, 3, 60),
    done(7, 2, 2, 70),
    done(8, 3, 4, 90),
    done(9, 2, 5, 75),
    done(10, 2, 2, 60),
    done(11, 3, 3, 80),
    done(12, 3, 1, 70),

    // Activos ahora: entraron hace poco y todavía no escanearon la salida.
    { userId: 3, sedeId: 1, enteredAt: ago(40 * MINUTE), exitedAt: null },
    { userId: 6, sedeId: 1, enteredAt: ago(90 * MINUTE), exitedAt: null },
    { userId: 9, sedeId: 2, enteredAt: ago(30 * MINUTE), exitedAt: null },
    { userId: 10, sedeId: 2, enteredAt: ago(60 * MINUTE), exitedAt: null },
    { userId: 12, sedeId: 3, enteredAt: ago(20 * MINUTE), exitedAt: null },

    // Se olvidó de escanear la salida: pasaron más de 3 h, así que el backend la cierra sola
    // (con exitedAt = enteredAt + 3 h) la primera vez que se consulte la asistencia.
    { userId: 4, sedeId: 1, enteredAt: ago(5 * HOUR), exitedAt: null },
  ];
}
