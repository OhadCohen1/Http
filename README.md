# Http

Simple HTTP server built with Node.js and TypeScript.

## Features

- Serves static files from the `src/public` folder
- Exposes JSON API routes
- Returns a JSON `404` response for unknown routes
- Uses `.env` for the server port

## Project Structure

```text
src/
  index.ts        # loads environment variables
  server.ts       # creates and starts the HTTP server
  router.ts       # handles API and static routes
  public/         # static files (HTML, CSS, JS)
```

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the project root:

```env
PORT=5001
```

## Run In Development

```bash
npm run dev
```

## Build And Run

```bash
npm run build
npm start
```

## Available Routes

- `GET /` - serves `index.html`
- `GET /style.css` - serves `style.css`
- `GET /app.js` - serves `app.js`
- `GET /api/data` - returns sample student data as JSON
- `GET /api/status` - returns server status as JSON
- Any other route returns a JSON `404` response

## Example 404 Response

```json
{
  "error": "Route not found",
  "statusCode": 404,
  "path": "/unknown-route"
}
```