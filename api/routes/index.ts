// API 路由汇总

import { Router, type Request, type Response } from 'express';
import { listDestinations, listCompanions } from '../services/destinations.service.js';
import { estimateBudget } from '../services/budget.service.js';
import { generateGuide } from '../services/guide.service.js';
import { listXhsGuides } from '../services/xhs.service.js';
import { listHotelsByDestination } from '../services/hotels.service.js';
import type { GenerateGuideRequest } from '../../shared/types.js';

const router = Router();

// GET /api/destinations
router.get('/destinations', (_req: Request, res: Response) => {
  res.json(listDestinations());
});

// GET /api/companions
router.get('/companions', (_req: Request, res: Response) => {
  res.json(listCompanions());
});

// GET /api/budget/estimate?destination=...&style=...&factor=...&days=...&customBudget=...
router.get('/budget/estimate', (req: Request, res: Response) => {
  const { destination, style, factor, days, customBudget } = req.query;
  if (!destination || typeof destination !== 'string') {
    res.status(400).json({ success: false, error: 'destination is required' });
    return;
  }
  const custom = customBudget ? Number(customBudget) : undefined;
  const result = estimateBudget(
    destination,
    Number(style ?? 1),
    Number(factor ?? 1),
    Number(days ?? 1),
    custom && custom > 0 ? custom : undefined,
  );
  res.json(result);
});

// POST /api/guide/generate
router.post('/guide/generate', (req: Request, res: Response) => {
  const body = req.body as GenerateGuideRequest;
  if (!body?.destination || !body?.days) {
    res.status(400).json({ success: false, error: 'destination and days are required' });
    return;
  }
  const result = generateGuide(body);
  res.json(result);
});

// GET /api/hotels?destination=...
router.get('/hotels', (req: Request, res: Response) => {
  const { destination } = req.query;
  if (!destination || typeof destination !== 'string') {
    res.status(400).json({ success: false, error: 'destination is required' });
    return;
  }
  res.json(listHotelsByDestination(destination));
});

// GET /api/xhs-guides?destination=...&limit=5&sort=likes
router.get('/xhs-guides', (req: Request, res: Response) => {
  const { destination, limit, sort } = req.query;
  if (!destination || typeof destination !== 'string') {
    res.status(400).json({ success: false, error: 'destination is required' });
    return;
  }
  const result = listXhsGuides(
    destination,
    Number(limit ?? 5),
    sort === 'default' ? 'default' : 'likes',
  );
  res.json(result);
});

export default router;
