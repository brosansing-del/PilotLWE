import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// Download publishers' Open Graph images at build time. Never touch /images/articles.
const outputDir = join(process.cwd(), 'public', 'images', 'new-beginnings', 'auto');
const inFlight = new Map<string, Promise<string | undefined>>();
const timeoutMs = 9000;

function metaImage(html: string): string | undefined {
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    const attrs: Record<string, string> = {};
    for (const match of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
      attrs[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4];
    }
    if (['og:image', 'og:image:url', 'twitter:image', 'twitter:image:src'].includes((attrs.property ?? attrs.name ?? '').toLowerCase()) && attrs.content) {
      return attrs.content.replace(/&amp;/g, '&');
    }
  }
}

async function getImage(articleUrl: string): Promise<string | undefined> {
  try {
    const source = new URL(articleUrl);
    if (source.protocol !== 'https:') return undefined;
    const hash = createHash('sha256').update(articleUrl).digest('hex').slice(0, 18);
    await mkdir(outputDir, { recursive: true });
    // Reuse previously downloaded images, including when the publisher is offline.
    for (const ext of ['jpg', 'png', 'webp', 'gif']) {
      try {
        await readFile(join(outputDir, `${hash}.${ext}`));
        return `images/new-beginnings/auto/${hash}.${ext}`;
      } catch { /* not cached */ }
    }
    const page = await fetch(articleUrl, { signal: AbortSignal.timeout(timeoutMs), headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ArchivePreview/1.0)', Accept: 'text/html' } });
    if (!page.ok || !(page.headers.get('content-type') ?? '').includes('text/html')) return undefined;
    const html = (await page.text()).slice(0, 750_000);
    const raw = metaImage(html);
    if (!raw) return undefined;
    const imageUrl = new URL(raw, page.url);
    if (imageUrl.protocol !== 'https:') return undefined;
    const response = await fetch(imageUrl, { signal: AbortSignal.timeout(timeoutMs), headers: { 'User-Agent': 'Mozilla/5.0', Referer: source.origin + '/' } });
    if (!response.ok) return undefined;
    const mime = (response.headers.get('content-type') ?? '').split(';')[0].toLowerCase();
    const ext = ({ 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' } as Record<string, string>)[mime];
    if (!ext) return undefined;
    const bytes = new Uint8Array(await response.arrayBuffer());
    if (bytes.length < 100 || bytes.length > 5_000_000) return undefined;
    await writeFile(join(outputDir, `${hash}.${ext}`), bytes);
    return `images/new-beginnings/auto/${hash}.${ext}`;
  } catch (error) {
    console.warn(`[New Beginnings] Could not retrieve image for ${articleUrl}:`, error instanceof Error ? error.message : error);
    return undefined;
  }
}

export function articleImage(articleUrl: string): Promise<string | undefined> {
  if (!inFlight.has(articleUrl)) inFlight.set(articleUrl, getImage(articleUrl));
  return inFlight.get(articleUrl)!;
}
