# Hanzla Shahzad · Full-Stack & AI Developer

Next.js App Router portfolio with an optional Express API, MongoDB Atlas page counters and a retrieval-based assistant.

## Run

Use Node.js 24. Run `npm install`, then `npm run dev` to preview the UI. Run `npm test` for offline API tests. For production, run `npm run build` then `npm start`. Express serves the exported site and API on port 3000 by default. Static deployments can use the out directory by itself.

## Personalization

Private assets and contact details are intentionally excluded. Place your own portrait and CV in public as hanzla.webp and Hanzla-Shahzad-CV.pdf. Set these build variables in .env.local before building.

```
NEXT_PUBLIC_PORTRAIT=/hanzla.webp
NEXT_PUBLIC_CV=/Hanzla-Shahzad-CV.pdf
NEXT_PUBLIC_PHONE=
NEXT_PUBLIC_EMAIL=
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Use the deployed API origin without a trailing slash in production. Omit the API URL for local keyword search only. All NEXT_PUBLIC values are visible to visitors.

## API configuration

Set secrets in the Node host environment at runtime. Express does not load .env.local automatically.

- MONGODB_URI enables daily aggregate page counts in portfolio.dailyVisits. Use an Atlas cluster that allows only the backend network and a dedicated database user with restricted access. No IP addresses are written to this collection.
- OPENAI_API_KEY enables generation with one read-only tool call to select a portfolio record, plus keyword retrieval. OPENAI_MODEL overrides the model. Questions and selected records are sent to the model provider when enabled. Avoid entering personal information. Use a provider budget and test the integration before public launch.
- FRONTEND_ORIGIN allows one separate HTTPS frontend origin. Set TRUSTED_PROXY only for a known reverse proxy address or subnet.
- Per-process limits are 40 API requests per minute per IP, 8 questions per minute per IP and four concurrent generations. Put shared rate limiting at the edge for multiple replicas. Check traffic with a controlled load test on the target infrastructure before promising capacity.

The deployed private version uses the owner's media. The source defaults to a monogram and LinkedIn until those fields are set.
