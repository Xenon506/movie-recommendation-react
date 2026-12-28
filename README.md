# Reel Scout

Search popular movies, browse title results, and save favorites in your browser.

## Setup

1. Copy `.env.example` to `.env.local`.
2. Replace the example value with your TMDB API key (v3). A TMDB API Read Access Token can also be used as `TMDB_ACCESS_TOKEN`.
3. Run `npm run dev` and open the local URL printed by Vite.

The development command starts both the Vite frontend and the local movie API. The credential stays on the server and is not included in the frontend bundle. You can also run the servers separately with `npm run dev:web` and `npm run dev:api`.

Without a TMDB credential, the site still loads and explains how to configure movie data. For deployment, route `/api` requests to the Node server and configure `TMDB_API_KEY` or `TMDB_ACCESS_TOKEN` on that server.
