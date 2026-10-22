This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```
.
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
.

<!-- TEMP ignored paths test A1: README only -->

<!-- A5a -->

<!-- TEMP B7 -->

<!-- TEMP B8a -->

<!-- TEMP test C14: README only with an empty ignored list, must deploy -->

<!-- TEMP test C15b: README only while a deploy is running -->

<!-- TEMP test C16b: README only after a rolled back deploy -->

## Environment variables (value-validation test)

`GET /api/env-check` reports what the app received, without printing any value.
It answers 200 when everything it needs is set correctly and 503 with the list of problems otherwise.

| Variable | Required | What it holds |
|---|---|---|
| `SIGNING_SECRET` | yes | Base64 of 32 bytes, 44 characters ending in `=`. Generate with `openssl rand -base64 32`. |
| `PRIVATE_KEY` | no | A PEM private key on one line, newlines written as `\n`. |
| `DATABASE_URL` | no | A URL whose query string contains `=`, for example `postgres://u:p@host:5432/db?sslmode=require`. |

To check a value after a deploy, compare its fingerprint with the one the endpoint shows:

```bash
printf '%s' "$SIGNING_SECRET" | shasum -a 256 | cut -c1-16
```

Values that start with a quote but do not end with the same quote, for example `'abc',`, are refused by the dashboard before they are saved.
