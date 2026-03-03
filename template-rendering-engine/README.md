# Template Rendering Engine

A microservice for rendering templates using Handlebars, EJS, or Mustache engines. Accepts a template string and data payload via HTTP, and returns the rendered output.

## API

### `GET /health`

Returns service health and metadata.

**Response:**
```json
{
  "status": "ok",
  "version": "0.1.0",
  "uptime": 42,
  "engines": ["handlebars", "ejs", "mustache"]
}
```

### `POST /render`

Renders a template with the given engine and data.

**Request body:**
```json
{
  "engine": "handlebars",
  "template": "Hello, {{name}}!",
  "data": { "name": "World" },
  "options": {
    "strict": false
  }
}
```

**Response:**
```json
{
  "output": "Hello, World!",
  "engine": "handlebars",
  "renderedAt": "2024-01-01T00:00:00.000Z"
}
```

**Supported engines:** `handlebars`, `ejs`, `mustache`

## Development

```bash
cp .env.example .env
npm install
npm run dev
```

## Testing

```bash
npm test
npm run test:watch
```

## Docker

```bash
# Production
docker compose up template-engine

# Development (hot reload)
docker compose --profile dev up template-engine-dev
```

## Configuration

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | HTTP port |
| `NODE_ENV` | `development` | Environment |
| `LOG_LEVEL` | `info` | Winston log level |
| `RATE_LIMIT_MAX` | `100` | Max requests per minute |
| `CORS_ORIGIN` | `*` | Allowed CORS origin |
