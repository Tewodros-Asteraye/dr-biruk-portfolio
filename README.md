# Dr. Biruk Tesfaye Alemu Portfolio

## Admin Studio setup

The portfolio keeps its bundled content as a fallback. To enable MongoDB-backed editing:

1. Install dependencies with `npm install`.
2. Start a local MongoDB instance, or provide a hosted MongoDB connection string.
3. Copy `.env.example` to `.env` and set `MONGO_URI` (or `MONGODB_URI`), `ADMIN_EMAIL`, an `ADMIN_PASSWORD` of at least 12 characters, a `JWT_SECRET` of at least 32 characters, `RESEND_API_KEY`, and `RESEND_FROM_EMAIL`. Set `RESEND_FROM_EMAIL` to a sender address verified in Resend. Keep secrets in `.env`; do not commit it.
4. Run `npm run dev`. The command starts the Vite frontend and Express API; the API seeds the empty database with the current portfolio content.
5. Open the **Admin** link in the page footer and sign in with the configured admin credentials.

The Admin Studio stores JWTs in memory, expires them after one hour, and rate-limits login attempts. Changes are saved to MongoDB, uploaded images are stored in the `uploads/` directory by default, and active public pages receive content updates over server-sent events.

To run the production server locally, first run `npm run build`, then start Express with `npm run server:start`. The server serves the built frontend and API on port `3001` by default. Local uploads are stored in `uploads/`.

## Deploy to Vercel

Vercel runs `npm run build:vercel`, which compiles the Express server into `server-build/` and builds the Vite frontend into `dist/`. Rewrites send `/api/*` requests to the Express function in `api/index.js`. Set `MONGODB_URI` (or `MONGO_URI`), `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `JWT_SECRET`, `RESEND_API_KEY`, and `RESEND_FROM_EMAIL` in the Vercel project environment settings. `RESEND_FROM_EMAIL` must be a sender address verified in Resend; never use the visitor's address as the sender. Configure MongoDB Atlas network access for the Vercel deployment.

For durable Admin image uploads, create a **public Vercel Blob store** and connect it to the project. Vercel's Blob OIDC variables are then available to the server function. Local development continues to save uploads in `uploads/`; Vercel uploads are stored in Blob because the function filesystem is temporary.

If MongoDB or the API is unavailable, the public site continues to render the existing bundled content; Admin Studio requires the API and MongoDB to be configured.
