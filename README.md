# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## Running the app

Copy `.env.example` to `.env.local` and set `TASTEDIVE_API_KEY` to your TasteDive API key. Start the API server with `npm run dev:api` and the frontend with `npm run dev` in separate terminals.

The API key is read by the local Node server and is not included in the frontend bundle. For deployment, route `/api` requests to the Node server.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
