import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import {
  skillDoorsData,
  projectsData,
  timelineEntriesData,
} from '../src/data/portfolioData.js';

const prisma = new PrismaClient();

async function seed() {
  if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes('USER:PASSWORD@HOST')) {
    console.error(
      '[Seed] DATABASE_URL is missing or still uses placeholder credentials. Copy server/.env.example to server/.env and configure your PostgreSQL URL first.'
    );
    process.exit(1);
  }

  console.log('[Seed] Seeding Ayush Kushwaha portfolio database...');

  const doorIdBySlug = new Map();

  for (const door of skillDoorsData) {
    const savedDoor = await prisma.skillDoor.upsert({
      where: { slug: door.slug },
      update: {
        number: door.number,
        title: door.title,
        subtitle: door.subtitle,
        description: door.description,
        order: door.order,
      },
      create: door,
    });
    doorIdBySlug.set(savedDoor.slug, savedDoor.id);
  }

  for (const project of projectsData) {
    const doorId = doorIdBySlug.get(project.doorSlug);
    if (!doorId) {
      throw new Error(`Missing SkillDoor for slug: ${project.doorSlug}`);
    }

    const { doorSlug: _doorSlug, ...projectFields } = project;
    const existing = await prisma.project.findFirst({
      where: {
        doorId,
        title: projectFields.title,
      },
    });

    if (existing) {
      await prisma.project.update({
        where: { id: existing.id },
        data: {
          ...projectFields,
          doorId,
        },
      });
    } else {
      await prisma.project.create({
        data: {
          ...projectFields,
          doorId,
        },
      });
    }
  }

  const syncedTimelineIds = [];

  for (const entry of timelineEntriesData) {
    const matches = await prisma.timelineEntry.findMany({
      where: {
        role: entry.role,
        organization: entry.organization,
      },
      orderBy: { order: 'asc' },
    });

    if (matches.length > 0) {
      const [primary, ...duplicates] = matches;
      const updated = await prisma.timelineEntry.update({
        where: { id: primary.id },
        data: entry,
      });
      syncedTimelineIds.push(updated.id);

      if (duplicates.length > 0) {
        await prisma.timelineEntry.deleteMany({
          where: { id: { in: duplicates.map((item) => item.id) } },
        });
      }
    } else {
      const created = await prisma.timelineEntry.create({
        data: entry,
      });
      syncedTimelineIds.push(created.id);
    }
  }

  await prisma.timelineEntry.deleteMany({
    where: {
      id: { notIn: syncedTimelineIds },
    },
  });

  console.log(
    `[Seed] Done: ${skillDoorsData.length} skill doors, ${projectsData.length} projects, ${timelineEntriesData.length} timeline entries.`
  );
}

seed()
  .catch((error) => {
    console.error('[Seed] Failed:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
