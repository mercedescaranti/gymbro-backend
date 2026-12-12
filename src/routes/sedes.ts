import { Router } from 'express';

import { prisma } from '../db';
import { toApiSede } from '../serializers';

// Cualquier usuario con sesión (ver app.ts).
export const sedesRouter = Router();

sedesRouter.get('/', async (_req, res) => {
  const sedes = await prisma.sede.findMany({ orderBy: { id: 'asc' } });
  res.json({ sedes: sedes.map(toApiSede) });
});
