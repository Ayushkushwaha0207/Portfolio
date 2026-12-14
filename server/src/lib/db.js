import { PrismaClient } from '@prisma/client';

let prismaInstance = null;
let databaseConnected = false;

export function hasConfiguredDatabaseUrl() {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) return false;
  if (url.includes('USER:PASSWORD@HOST')) return false;
  return true;
}

export function getPrismaClient() {
  if (!hasConfiguredDatabaseUrl()) {
    return null;
  }

  if (!prismaInstance) {
    prismaInstance = new PrismaClient();
  }

  return prismaInstance;
}

export function isDatabaseFallbackError(error) {
  if (!error) return false;

  const fallbackErrorCodes = new Set([
    'P1000', // Authentication failed
    'P1001', // Can't reach database server
    'P1002', // Database server timed out
    'P1003', // Database does not exist
    'P1008', // Operations timed out
    'P1017', // Server closed connection
    'P2021', // Table does not exist in database
    'P2022', // Column does not exist in database
  ]);

  if (error.code && fallbackErrorCodes.has(error.code)) {
    return true;
  }

  const name = error.name || '';
  return (
    name === 'PrismaClientInitializationError' ||
    name === 'PrismaClientRustPanicError'
  );
}

export async function initializeDatabase() {
  if (!hasConfiguredDatabaseUrl()) {
    databaseConnected = false;
    console.warn(
      '[DB] DATABASE_URL is not configured. Running in fallback JSON mode.'
    );
    console.warn(
      '[DB] Copy server/.env.example to server/.env, add your PostgreSQL URL, and run: npm run db:push && npm run db:seed'
    );
    return false;
  }

  const prisma = getPrismaClient();

  try {
    await prisma.$queryRaw`SELECT 1`;
    databaseConnected = true;
    console.log('[DB] Connected to PostgreSQL via Prisma ORM.');
    return true;
  } catch (error) {
    databaseConnected = false;
    console.warn(
      `[DB] Could not connect to PostgreSQL (${error.message}). Falling back to local portfolio data.`
    );
    return false;
  }
}

export function isDatabaseConnected() {
  return databaseConnected;
}

export function setDatabaseConnected(connected) {
  databaseConnected = connected;
}

export async function disconnectDatabase() {
  if (prismaInstance) {
    await prismaInstance.$disconnect();
    prismaInstance = null;
    databaseConnected = false;
  }
}
