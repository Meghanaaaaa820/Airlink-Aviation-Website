# Airlink Aviation • website handover

This is a standalone replacement for the old React/Vite pnpm workspace. Node 24 and Express serve HTML, CSS, local images, PDF downloads and the API together. There is no build step. Keep the old repository and service available for rollback. Do not merge the extracted files into the old workspace root.

## Preview locally

Extract the ZIP. Open Git Bash in the extracted folder containing server.js and package.json. Run each command separately.

1. Install the locked dependencies with `npm ci`.
2. Check the catalogue and enquiry API with `npm test`. The automated test uses simulated email delivery.
3. Start with `npm start`. Visit http://localhost:3000 in your browser. Stop with Ctrl+C.

For a local integration test only, copy .env.example to .env, add test values privately and start with `node --env-file=.env server.js`. npm start uses the environment supplied by the host. Keep .env out of Git. Product browsing works without any environment variables.

## Stage on Render

1. Put this folder's contents in a new private GitHub repository, keeping package.json at its root. Avoid pushing directly to the branch connected to production.
2. Create a separate Render Web Service from that repository. Select Node, leave Root Directory blank and use Node 24. Build command is `npm ci && npm test`. Start command is `npm start`. Health check path is `/api/healthz`. Render provides PORT. The previous pnpm commands are for the old project.
3. In the service environment, set RESEND_API_KEY, RESEND_FROM_EMAIL (an authorised sender) and ENQUIRY_TO_EMAIL (one or more approved inboxes separated by commas). Test with a controlled inbox before enabling real customer enquiries. Never put credentials in source code or screenshots. Replace any still-active credentials previously pasted into chats.
4. For persistent records set DATABASE_URL to the appropriate PostgreSQL internal URL. Use a separate test database for staging. The old enquiries table is compatible. For a fresh database, apply enquiries.sql once using an authorised SQL console. No schema push, product seed or database reset is necessary. Confirm database backups and retention before production.
5. Visit the new onrender.com address. Check /products and /api/products for all ten entries, reload a detail link, select the rectangular Micro-D connector with 25 pins, check the quote form, send one test and confirm receipt, reply address and saved row. Download both PDFs. Test mobile navigation, desktop, product search and direct links.
6. Verify names, product ratings, photos, company profile, phone numbers and sales mailbox with Airlink before release. The hero is an illustration of a multi-branch harness with aircraft and naval imagery. The logo is displayed from the original navy and red Airlink sign image using a CSS crop. The full public sign image is included in public/img/airlink.webp. Check the artwork before release. The rectangular Micro-D product images and values come from the supplied sheet. The press illustrations are AI-assisted transparent cutouts based on two workshop photographs. Check mechanical details against the equipment before publication. Confirm the existing website has no additional database-only products or resources before switching.
7. After acceptance, record the old production repository, branch, commit, environment and build/start settings. Prefer deploying the tested code through the existing production service with the new npm commands, keeping the existing custom domains. Check both HTTPS hostnames, redirects, products and enquiries after deployment. For rollback restore the prior source and build/start settings and redeploy the last working version. No DNS edits are required for a same-service code change.

## Behaviour and maintenance

- catalogue.js is the product source for the rendered pages and API. Database changes to products or resources will not appear automatically. Edit catalogue.js and views.js, then test and redeploy. Keep the Micro-D PDF in sync manually. The historical microd-connectors path now displays Micro-D. BOM support moved to /products/assemblies-bom-parts.
- views.js contains the page templates, contacts and download list. public/ui.js controls the mobile menu, slides, search, gallery and form. public/style.css controls layout and photo framing. server.js serves the routes, validates submissions and handles delivery.
- The form attempts storage and notification independently. If PostgreSQL is unavailable, successful email can still deliver a lead without a database copy. If only storage succeeds, the visitor sees a saved reference and a warning. Monitor logs and review the enquiries table for missed notifications. If neither succeeds, the form retains the text and shows a direct email option. The health check only confirms the app is running.
- The submission limit is per process. For high traffic, add shared abuse protection and a retry queue. Restrict access to customer records and establish a retention policy.
- The site contains local Inter font files with their licence. Existing company assets and the supplied company presentation are included for Airlink's use.
