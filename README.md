# IPOCheck India

A Next.js starter for a premium, mobile-friendly Indian IPO allotment checker.

## What's included
- Premium fintech homepage (white + emerald palette)
- IPO selector and PAN/application-number input
- Client-side format validation
- Backend API route that fails closed until an authorized integration is configured
- Sample IPO cards clearly marked as demo data

## Run locally
1. Install Node.js 18.17+.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

## Important: live allotment integrations are not included
The `/api/check-allotment` route intentionally returns HTTP 501. It does not scrape registrar websites, store identifiers, or send them to any third party. Before enabling live checks, obtain written authorization and technical documentation from each registrar or a reputable data provider. Implement one adapter per approved source, verify its permitted use, add server-side authentication/secrets, rate limits, abuse monitoring, and security testing.

## Privacy and security checklist before launch
- Do not log PANs, application numbers, request bodies, or provider responses containing personal data.
- Avoid persistent storage of lookup identifiers; if transient processing is necessary, define strict retention and access controls.
- Use HTTPS, server-side secrets, rate limiting, bot protection, and audit logging that excludes personal identifiers.
- Publish a privacy notice and terms; obtain legal/security review for applicable Indian privacy requirements.
- Do not represent demo IPOs or demo results as real.

## Next build steps
1. Replace demo IPOs with a verified IPO catalogue.
2. Add a secured admin area for IPO metadata and registrar mapping.
3. Obtain and implement authorized registrar/data-provider adapters.
4. Add integration tests using provider-approved test fixtures.
5. Deploy to a managed host and configure monitoring.
