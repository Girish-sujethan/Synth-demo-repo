import { renderTemplate, getSupportedEngines } from '../src/services/renderer';

describe('getSupportedEngines', () => {
  it('returns the list of supported engines', () => {
    const engines = getSupportedEngines();
    expect(engines).toContain('handlebars');
    expect(engines).toContain('ejs');
    expect(engines).toContain('mustache');
  });
});

describe('renderTemplate', () => {
  describe('Handlebars', () => {
    it('renders a simple template', async () => {
      const result = await renderTemplate({
        engine: 'handlebars',
        template: 'Hello, {{name}}!',
        data: { name: 'World' },
      });
      expect(result.output).toBe('Hello, World!');
      expect(result.engine).toBe('handlebars');
      expect(result.renderedAt).toBeDefined();
    });

    it('renders a template with conditionals', async () => {
      const result = await renderTemplate({
        engine: 'handlebars',
        template: '{{#if show}}visible{{/if}}',
        data: { show: true },
      });
      expect(result.output).toBe('visible');
    });

    it('renders a template with loops', async () => {
      const result = await renderTemplate({
        engine: 'handlebars',
        template: '{{#each items}}{{this}},{{/each}}',
        data: { items: ['a', 'b', 'c'] },
      });
      expect(result.output).toBe('a,b,c,');
    });
  });

  describe('EJS', () => {
    it('renders a simple template', async () => {
      const result = await renderTemplate({
        engine: 'ejs',
        template: 'Hello, <%= name %>!',
        data: { name: 'World' },
      });
      expect(result.output).toBe('Hello, World!');
      expect(result.engine).toBe('ejs');
    });

    it('renders a template with conditionals', async () => {
      const result = await renderTemplate({
        engine: 'ejs',
        template: '<% if (show) { %>visible<% } %>',
        data: { show: true },
      });
      expect(result.output).toBe('visible');
    });
  });

  describe('Mustache', () => {
    it('renders a simple template', async () => {
      const result = await renderTemplate({
        engine: 'mustache',
        template: 'Hello, {{name}}!',
        data: { name: 'World' },
      });
      expect(result.output).toBe('Hello, World!');
      expect(result.engine).toBe('mustache');
    });

    it('renders a template with sections', async () => {
      const result = await renderTemplate({
        engine: 'mustache',
        template: '{{#show}}visible{{/show}}',
        data: { show: true },
      });
      expect(result.output).toBe('visible');
    });
  });

  it('throws for an unsupported engine', async () => {
    await expect(
      renderTemplate({
        engine: 'unknown' as never,
        template: 'Hello',
        data: {},
      })
    ).rejects.toThrow('Unsupported template engine');
  });
});
