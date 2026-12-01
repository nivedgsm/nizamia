# Nizamia Public School website
Next.js 15 App Router. Node.js 20+ recommended.

1. npm install
2. Copy .env.example to .env.local and configure values.
3. npm run dev, open http://localhost:3000.
4. npm run build && npm start for production.

Admin: /admin. Set a strong ADMIN_PASSWORD. The JSON editor supports admission headline, news (id/title/date/image/body), gallery (title/image). Content is saved to DATA_DIR; deploy on a Node server with persistent writable storage, not ephemeral serverless storage. Use HTTPS. Add distributed rate limiting and stronger admin authentication before public production deployment. Back up data/content.json. Image links must be HTTPS or local paths. Place approved assets under public/ and use /filename.jpg.

Enquiries send by SMTP only after configuration; no false success if unavailable. Confirm recipient, WhatsApp number, analytics consent requirements and contact details before launch. GA is optional. Existing campus and annual-day photos are remote links from the previous school website; download approved originals for optimized production hosting. Replace temporary N monogram with official logo. No invented testimonials, current admissions dates, club activity claims, leadership names, grades or fees. Obtain school-approved content and photo permissions. Archived events are clearly dated. Contact info and history sourced from https://www.nizamiaschool.com/. Design based on supplied GSM brief. No dependency installation or browser/build testing was performed in this environment.
