export type TemplateEngine = 'handlebars' | 'ejs' | 'mustache';

export interface RenderRequest {
  engine: TemplateEngine;
  template: string;
  data: Record<string, unknown>;
  options?: RenderOptions;
}

export interface RenderOptions {
  strict?: boolean;
  helpers?: Record<string, (...args: unknown[]) => unknown>;
}

export interface RenderResponse {
  output: string;
  engine: TemplateEngine;
  renderedAt: string;
}

export interface HealthResponse {
  status: 'ok' | 'degraded';
  version: string;
  uptime: number;
  engines: TemplateEngine[];
}

export interface ApiError {
  error: string;
  message: string;
  statusCode: number;
}
