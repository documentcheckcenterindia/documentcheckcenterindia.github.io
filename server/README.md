# Document Check Center — Server-side Auth Starter

This folder contains a minimal Node/Express starter to add server-side admin authentication for the Document Check Center.

IMPORTANT: This is a starter/demo. Do NOT use in production without reviewing and hardening (HTTPS, secure cookies, proper user store, input validation, rate-limiting, logging, etc.).

Steps to run (development):

1. Copy `.env.example` to `.env` and set values.
2. Install dependencies: `npm install`
3. Start server: `npm start` (or `npm run dev` with nodemon)
4. Visit http://localhost:3000 and use the admin link (or go to /admin). 

To generate a bcrypt hash for a password (recommended), run:

```bash
node -e "console.log(require('bcrypt').hashSync('yourPassword', 10))"
```

Then put the hash into `ADMIN_PASSWORD_HASH` in your `.env`.
