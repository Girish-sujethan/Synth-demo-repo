import { Router, Request, Response } from 'express';
import { renderTemplate } from '../services/renderer';
import { validateRenderRequest } from '../middleware/validate';
import { RenderRequest } from '../types';
import logger from '../logger';

const router = Router();

/**
 * POST /render
 * Renders a template with the given engine and data.
 */
router.post('/', validateRenderRequest, async (req: Request, res: Response) => {
  const renderReq = req.body as RenderRequest;

  try {
    const result = await renderTemplate(renderReq);
    res.status(200).json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Rendering failed';
    logger.error('Template rendering error', { error: message, engine: renderReq.engine });
    res.status(422).json({
      error: 'RenderError',
      message,
      statusCode: 422,
    });
  }
});

export default router;
