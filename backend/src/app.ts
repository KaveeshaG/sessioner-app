import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import 'dotenv/config';

import apiRouter from './router';
import { errorMiddleware } from './middleware/error.middleware';

const app = express();

// Trust the first proxy hop so req.ip resolves correctly for rate limiting.
// false = direct connection (dev), 1 = behind one proxy (production nginx/LB).
app.set('trust proxy', process.env.NODE_ENV === 'production' ? 1 : false);

// Security headers
app.use(helmet({ crossOriginEmbedderPolicy: false, contentSecurityPolicy: false }));

// CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Body parsing
app.use(express.json({ limit: '10kb' }));

// Health check (outside rate limiter)
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// All API routes — rate limiting is handled inside the router
app.use('/api/v1', apiRouter);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found', code: 'NOT_FOUND' });
});

// Global error handler (must be last)
app.use(errorMiddleware);

export default app;
