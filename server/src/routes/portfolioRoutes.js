import { Router } from 'express';
import {
  getPrismaClient,
  isDatabaseFallbackError,
  setDatabaseConnected,
} from '../lib/db.js';
import { getFallbackPortfolio } from '../lib/fallbackStore.js';

const router = Router();

router.get('/', async (_req, res) => {
  const prisma = getPrismaClient();

  if (prisma) {
    try {
      const [doors, timeline] = await Promise.all([
        prisma.skillDoor.findMany({
          orderBy: { order: 'asc' },
          include: {
            projects: {
              orderBy: [
                { isPlaceholder: 'asc' },
                { featured: 'desc' },
                { createdAt: 'asc' },
              ],
            },
          },
        }),
        prisma.timelineEntry.findMany({
          orderBy: { order: 'asc' },
        }),
      ]);

      setDatabaseConnected(true);

      if (doors.length > 0 || timeline.length > 0) {
        res.setHeader('X-Data-Source', 'postgresql');
        return res.json({ doors, timeline });
      }

      console.warn(
        '[Portfolio] PostgreSQL tables are empty. Returning fallback data until seeded (run: npm run db:seed).'
      );
    } catch (error) {
      if (!isDatabaseFallbackError(error)) {
        throw error;
      }
      setDatabaseConnected(false);
      console.warn(
        `[Portfolio] Database unavailable (${error.code || error.name}). Serving fallback data.`
      );
    }
  }

  res.setHeader('X-Data-Source', 'fallback');
  return res.json(getFallbackPortfolio());
});

export default router;
