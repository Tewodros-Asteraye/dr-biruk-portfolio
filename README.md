# Dr. Biruk Tesfaye Alemu Portfolio

## Admin Studio setup

The portfolio keeps its bundled content as a fallback. To enable MongoDB-backed editing:

1. Install dependencies with `npm install`.
2. Start a local MongoDB instance, or provide a hosted MongoDB connection string.
3. Copy `.env.example` to `.env` and set `MONGO_URI`, `ADMIN_EMAIL`, an `ADMIN_PASSWORD` of at least 12 characters, and a `JWT_SECRET` of at least 32 characters. Keep the existing Supabase URL/key configured for the contact form.
4. Run `npm run dev`. The command starts the Vite frontend and Express API; the API seeds the empty database with the current portfolio content.
5. Open the **Admin** link in the page footer and sign in with the configured admin credentials.

The Admin Studio stores JWTs in memory, expires them after one hour, and rate-limits login attempts. Changes are saved to MongoDB, uploaded images are stored in the `uploads/` directory by default, and active public pages receive content updates over server-sent events.

To run the production server, first run `npm run build`, then start the Express server with `npm run server:start`. The server serves the built frontend and API on port `3001` by default. Keep the `uploads/` directory on persistent storage in production.

If MongoDB or the API is unavailable, the public site continues to render the existing bundled content; Admin Studio requires the API and MongoDB to be configured.
