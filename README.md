# URL Shortener - Frontend (React + Vite + Material UI)

## What is inside
- A small React app (Vite) that provides:
  - URL Shortener page (up to 5 URLs at once)
  - Statistics page with list of shortened URLs
  - Client-side redirect route (`/r/:shortcode`)
- Logging middleware (browser-friendly) at `src/logging-middleware/index.js`.
- Uses localStorage for persistence (`shortlinks` key).

## How to run (Windows / macOS / Linux)
1. Unzip the project.
2. In the project folder, install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file at project root (you can copy from `.env.example`) and **do not commit it**.
   ```bash
   cp .env.example .env
   ```
   - If you want the frontend to send logs to the test server, set `VITE_AFF_TOKEN` to your token.
   - If you don't want logging, leave `VITE_AFF_TOKEN` empty.
4. Start the dev server (it will run on port 3000):
   ```bash
   npm run dev
   ```
5. Open http://localhost:3000 in your browser.

## Notes
- The app uses `localStorage` to store shortened links (key: `shortlinks`). This satisfies client-side persistence requirement.
- Redirection is handled client-side at route `/r/:shortcode` and increases access count.
- The logging middleware attempts to POST logs to `${VITE_AFF_BASE_URL}/evaluation-service/logs` with `Authorization: Bearer <VITE_AFF_TOKEN>`.
  - If the server is unreachable or CORS blocks the request, logs will fail silently but the app will continue to work.
