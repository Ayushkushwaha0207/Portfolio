import crypto from 'node:crypto';
import {
  skillDoorsData,
  projectsData,
  timelineEntriesData,
} from '../data/portfolioData.js';

const fallbackMessages = [];

function buildFallbackData() {
  const createdAt = new Date('2026-01-01T00:00:00.000Z').toISOString();

  const doorsBySlug = new Map();
  const doors = [...skillDoorsData]
    .sort((a, b) => a.order - b.order)
    .map((door, index) => {
      const doorRecord = {
        id: `fallback-door-${index + 1}`,
        ...door,
        projects: [],
      };
      doorsBySlug.set(door.slug, doorRecord);
      return doorRecord;
    });

  const projects = projectsData.map((project, index) => {
    const door = doorsBySlug.get(project.doorSlug);
    const { doorSlug: _doorSlug, ...fields } = project;

    const projectRecord = {
      id: `fallback-project-${index + 1}`,
      ...fields,
      doorId: door.id,
      createdAt,
    };

    door.projects.push(projectRecord);
    return {
      ...projectRecord,
      door: {
        id: door.id,
        slug: door.slug,
        number: door.number,
        title: door.title,
      },
    };
  });

  for (const door of doors) {
    door.projects.sort((a, b) => {
      if (a.isPlaceholder !== b.isPlaceholder) {
        return Number(a.isPlaceholder) - Number(b.isPlaceholder);
      }
      if (a.featured !== b.featured) {
        return Number(b.featured) - Number(a.featured);
      }
      return a.title.localeCompare(b.title);
    });
  }

  const timeline = [...timelineEntriesData]
    .sort((a, b) => a.order - b.order)
    .map((entry, index) => ({
      id: `fallback-timeline-${index + 1}`,
      ...entry,
    }));

  return { doors, projects, timeline };
}

export function getFallbackPortfolio() {
  const { doors, timeline } = buildFallbackData();
  return { doors, timeline };
}

export function getFallbackProjects(doorSlug) {
  const { projects } = buildFallbackData();
  const filtered = doorSlug
    ? projects.filter((project) => project.door.slug === doorSlug)
    : projects;

  return filtered.sort((a, b) => {
    if (a.isPlaceholder !== b.isPlaceholder) {
      return Number(a.isPlaceholder) - Number(b.isPlaceholder);
    }
    if (a.featured !== b.featured) {
      return Number(b.featured) - Number(a.featured);
    }
    return a.title.localeCompare(b.title);
  });
}

export function saveFallbackContact(payload) {
  const record = {
    id: `fallback-contact-${crypto.randomUUID()}`,
    ...payload,
    createdAt: new Date().toISOString(),
  };
  fallbackMessages.push(record);
  return record;
}
