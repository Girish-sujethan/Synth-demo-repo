import Handlebars from 'handlebars';
import ejs from 'ejs';
import Mustache from 'mustache';
import { RenderRequest, RenderResponse, TemplateEngine } from '../types';

const SUPPORTED_ENGINES: TemplateEngine[] = ['handlebars', 'ejs', 'mustache'];

export function getSupportedEngines(): TemplateEngine[] {
  return SUPPORTED_ENGINES;
}

export async function renderTemplate(req: RenderRequest): Promise<RenderResponse> {
  const { engine, template, data, options } = req;

  let output: string;

  switch (engine) {
    case 'handlebars': {
      const compiled = Handlebars.compile(template, {
        strict: options?.strict ?? false,
        ...(options?.helpers && {}),
      });
      if (options?.helpers) {
        Object.entries(options.helpers).forEach(([name, fn]) => {
          Handlebars.registerHelper(name, fn as Handlebars.HelperDelegate);
        });
      }
      output = compiled(data);
      break;
    }

    case 'ejs': {
      output = ejs.render(template, data, {
        strict: options?.strict ?? false,
      });
      break;
    }

    case 'mustache': {
      output = Mustache.render(template, data);
      break;
    }

    default:
      throw new Error(`Unsupported template engine: ${engine}`);
  }

  return {
    output,
    engine,
    renderedAt: new Date().toISOString(),
  };
}
