import { Router, Request, Response } from 'express';
import * as clawdbot from '../services/clawdbot';

const router = Router();

// GET /api/status - System status
router.get('/status', async (_req: Request, res: Response) => {
  try {
    const status = await clawdbot.getStatus();
    res.json(status);
  } catch (error) {
    console.error('Error getting status:', error);
    res.status(500).json({ error: 'Failed to get status' });
  }
});

// GET /api/skills - Skills list
router.get('/skills', async (_req: Request, res: Response) => {
  try {
    const skills = await clawdbot.getSkills();
    res.json(skills);
  } catch (error) {
    console.error('Error getting skills:', error);
    res.status(500).json({ error: 'Failed to get skills' });
  }
});

// GET /api/sessions - Sessions list
router.get('/sessions', async (_req: Request, res: Response) => {
  try {
    const sessions = await clawdbot.getSessions();
    res.json(sessions);
  } catch (error) {
    console.error('Error getting sessions:', error);
    res.status(500).json({ error: 'Failed to get sessions' });
  }
});

// GET /api/health - Health check
router.get('/health', async (_req: Request, res: Response) => {
  try {
    const health = await clawdbot.getHealth();
    res.json(health);
  } catch (error) {
    console.error('Error getting health:', error);
    res.status(500).json({ error: 'Failed to get health' });
  }
});

// GET /api/cron - Cron jobs
router.get('/cron', async (_req: Request, res: Response) => {
  try {
    const cron = await clawdbot.getCronJobs();
    res.json(cron);
  } catch (error) {
    console.error('Error getting cron jobs:', error);
    res.status(500).json({ error: 'Failed to get cron jobs' });
  }
});

export default router;
