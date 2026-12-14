import { Router } from 'express';
import { isDatabaseConnected } from '../lib/db.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    database: isDatabaseConnected() ? 'connected' : 'fallback',
  });
});

export default router;
