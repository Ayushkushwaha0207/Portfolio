import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import {
  getPrismaClient,
  isDatabaseFallbackError,
  setDatabaseConnected,
} from '../lib/db.js';
import { saveFallbackContact } from '../lib/fallbackStore.js';

const router = Router();

const contactRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    error:
      'Too many contact submissions from this IP. Please try again in 15 minutes or email ayushkush351@gmail.com directly.',
  },
});

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContactPayload(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {
      valid: false,
      details: { body: 'Request body must be a JSON object.' },
    };
  }

  const details = {};

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  if (name.length < 2 || name.length > 120) {
    details.name = 'Name must be between 2 and 120 characters.';
  }

  const email = typeof body.email === 'string' ? body.email.trim() : '';
  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    details.email = 'Please provide a valid email address.';
  }

  let companyOrRole = null;
  if (body.companyOrRole !== undefined && body.companyOrRole !== null) {
    if (typeof body.companyOrRole !== 'string') {
      details.companyOrRole = 'Company or role must be text.';
    } else {
      const trimmed = body.companyOrRole.trim();
      if (trimmed.length > 150) {
        details.companyOrRole =
          'Company or role must be 150 characters or fewer.';
      } else if (trimmed.length > 0) {
        companyOrRole = trimmed;
      }
    }
  }

  const inquiryType =
    typeof body.inquiryType === 'string' ? body.inquiryType.trim() : '';
  if (!inquiryType || inquiryType.length > 100) {
    details.inquiryType =
      'Inquiry type is required and must be 100 characters or fewer.';
  }

  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (message.length < 2 || message.length > 5000) {
    details.message = 'Message must be between 2 and 5000 characters.';
  }

  if (Object.keys(details).length > 0) {
    return { valid: false, details };
  }

  return {
    valid: true,
    data: {
      name,
      email,
      companyOrRole,
      inquiryType,
      message,
    },
  };
}

router.post('/', contactRateLimiter, async (req, res) => {
  const validation = validateContactPayload(req.body);
  if (!validation.valid) {
    return res.status(400).json({
      error: 'Validation failed',
      details: validation.details,
    });
  }

  const prisma = getPrismaClient();

  if (prisma) {
    try {
      const created = await prisma.contactMessage.create({
        data: validation.data,
        select: { id: true },
      });

      setDatabaseConnected(true);
      res.setHeader('X-Data-Source', 'postgresql');
      return res.status(201).json({ success: true, id: created.id });
    } catch (error) {
      if (!isDatabaseFallbackError(error)) {
        throw error;
      }
      setDatabaseConnected(false);
      console.warn(
        `[Contact] Database unavailable (${error.code || error.name}). Saving inquiry to fallback store.`
      );
    }
  }

  const saved = saveFallbackContact(validation.data);
  console.info(
    `[Contact] Stored fallback message ${saved.id} from ${saved.email} (${saved.inquiryType}).`
  );
  res.setHeader('X-Data-Source', 'fallback');
  return res.status(201).json({ success: true, id: saved.id });
});

export default router;
