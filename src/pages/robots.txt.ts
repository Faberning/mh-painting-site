// robots.txt, generated from INDEXING in consts.ts.
// While INDEXING.open is false (the redesign hold) everything is disallowed.
// When it flips to true this serves the original AI-crawlers-allowed file with
// the sitemap line. Keeping it one switch means it can't go live half-open.
import { BUSINESS, INDEXING } from "../consts";

export function GET() {
  const body = INDEXING.open
    ? `# MH Painting robots.txt — AI crawlers EXPLICITLY ALLOWED (EKO §3 / Karin lesson).
# Cloudflare's default edge bot-block is the real silent failure — robots is the
# secondary signal. Kept Disallow-free to match the kit's known-good pattern
# (the check-gate's AI-block scan is order-sensitive to any Disallow line).
User-agent: GPTBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: *
Allow: /

Sitemap: ${BUSINESS.url}/sitemap-index.xml
`
    : `# HOLD: the redesigned site is not open to search engines or AI crawlers yet.
# Flip INDEXING.open in src/consts.ts when Freddie says the GEO rings are complete.
User-agent: *
Disallow: /
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
