import { createHash } from "crypto";
import { NextResponse } from "next/server";

// Read the environment on every request, so a value changed in Kuberns shows up after the deploy.
export const dynamic = "force-dynamic";

const BASE64_32_BYTES = /^[A-Za-z0-9+/]{43}=$/;
const SURROUNDING_JUNK = /^["',]|["',]$/;

// Test-only endpoint: it reports what the app received without printing a value, so a variable
// that holds "=" (a base64 secret, a PEM key, a URL with a query string) can be checked after a deploy.
function describe(value: string | undefined) {
  if (value === undefined || value === "") return { present: false };

  return {
    present: true,
    length: value.length,
    equalsSigns: (value.match(/=/g) ?? []).length,
    firstChar: value[0],
    lastChar: value[value.length - 1],
    // Compare with: printf '%s' "$VALUE" | shasum -a 256 | cut -c1-16
    sha256: createHash("sha256").update(value).digest("hex").slice(0, 16),
  };
}

export function GET() {
  const signingSecret = process.env.SIGNING_SECRET;
  const privateKey = process.env.PRIVATE_KEY;
  const databaseUrl = process.env.DATABASE_URL;

  const problems: string[] = [];

  // Required: base64 of 32 random bytes (openssl rand -base64 32), 44 characters ending in "=".
  if (!signingSecret) {
    problems.push(
      "SIGNING_SECRET is required. Generate one with: openssl rand -base64 32"
    );
  } else if (!BASE64_32_BYTES.test(signingSecret)) {
    problems.push(
      SURROUNDING_JUNK.test(signingSecret)
        ? "SIGNING_SECRET has a quote or comma around it, so it is not the value that was meant to be saved."
        : "SIGNING_SECRET must be base64 of 32 bytes: 44 characters ending in =."
    );
  }

  // Optional: a PEM key. Newlines may arrive as the two characters \n.
  if (privateKey) {
    const pem = privateKey.replace(/\\n/g, "\n").trim();
    if (!/^-----BEGIN [A-Z ]*PRIVATE KEY-----\n[\s\S]+\n-----END [A-Z ]*PRIVATE KEY-----$/.test(pem)) {
      problems.push("PRIVATE_KEY is not a PEM private key.");
    }
  }

  // Optional: a connection URL whose query string carries "=".
  if (databaseUrl) {
    try {
      const url = new URL(databaseUrl);
      if (url.search.length <= 1) {
        problems.push("DATABASE_URL has no query string to check.");
      }
    } catch {
      problems.push("DATABASE_URL is not a valid URL.");
    }
  }

  return NextResponse.json(
    {
      ok: problems.length === 0,
      problems,
      variables: {
        SIGNING_SECRET: describe(signingSecret),
        PRIVATE_KEY: describe(privateKey),
        DATABASE_URL: describe(databaseUrl),
      },
    },
    { status: problems.length === 0 ? 200 : 503 }
  );
}
