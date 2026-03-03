import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';

const renderSchema = Joi.object({
  engine: Joi.string().valid('handlebars', 'ejs', 'mustache').required(),
  template: Joi.string().min(1).required(),
  data: Joi.object().default({}),
  options: Joi.object({
    strict: Joi.boolean().default(false),
  }).optional(),
});

export function validateRenderRequest(req: Request, res: Response, next: NextFunction): void {
  const { error, value } = renderSchema.validate(req.body, { abortEarly: false });

  if (error) {
    res.status(400).json({
      error: 'ValidationError',
      message: error.details.map((d) => d.message).join('; '),
      statusCode: 400,
    });
    return;
  }

  req.body = value;
  next();
}
