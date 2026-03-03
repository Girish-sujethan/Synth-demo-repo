import { Router, Request, Response } from 'express';
import { getSupportedEngines } from '../services/renderer';

const router = Router();

const startTime = Date.now();

router.get('/', (_req: Request, res: Response) => {
  const uptime = Math.floor((Date.now() - startTime) / 1000);

  res.status(200).json({
    status: 'ok',
    version: process.env.npm_package_version ?? '0.1.0',
    uptime,
    engines: getSupportedEngines(),
  });
});

export default router;
