import 'dotenv/config';
import { createApp } from './app.js';
import { disconnectDatabase, initializeDatabase } from './lib/db.js';

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  await initializeDatabase();

  const app = createApp();
  const server = app.listen(PORT, () => {
    console.log(
      `[Server] Ayush Kushwaha Portfolio API listening on http://localhost:${PORT}`
    );
    console.log(
      `[Server] Allowed CLIENT_URL: ${process.env.CLIENT_URL || 'http://localhost:5173'}`
    );
  });

  const shutdown = async (signal) => {
    console.log(`\n[Server] Received ${signal}. Shutting down gracefully...`);
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

startServer().catch(async (error) => {
  console.error('[Server] Fatal startup error:', error);
  await disconnectDatabase();
  process.exit(1);
});
