import { Router } from 'express';
import {
  getPrismaClient,
  isDatabaseFallbackError,
  setDatabaseConnected,
} from '../lib/db.js';
import { getFallbackProjects } from '../lib/fallbackStore.js';

const router = Router();

router.get('/', async (req, res) => {
  const doorSlug =
    typeof req.query.door === 'string' ? req.query.door.trim() : '';
  const prisma = getPrismaClient();

  if (prisma) {
    try {
      const where = doorSlug ? { door: { slug: doorSlug } } : undefined;
      const projects = await prisma.project.findMany({
        where,
        include: {
          door: {
            select: {
              id: true,
              slug: true,
              number: true,
              title: true,
            },
          },
        },
        orderBy: [
          { isPlaceholder: 'asc' },
          { featured: 'desc' },
          { createdAt: 'asc' },
        ],
      });

      setDatabaseConnected(true);

      const totalProjects = doorSlug
        ? await prisma.project.count()
        : projects.length;

      if (totalProjects > 0) {
        res.setHeader('X-Data-Source', 'postgresql');
        return res.json({ projects });
      }

      console.warn(
        '[Projects] PostgreSQL Project table is empty. Returning fallback data until seeded (run: npm run db:seed).'
      );
    } catch (error) {
      if (!isDatabaseFallbackError(error)) {
        throw error;
      }
      setDatabaseConnected(false);
      console.warn(
        `[Projects] Database unavailable (${error.code || error.name}). Serving fallback data.`
      );
    }
  }

  res.setHeader('X-Data-Source', 'fallback');
  return res.json({ projects: getFallbackProjects(doorSlug) });
});

export default router;
