// Finds the preview image a news page publishes for sharing
// (og:image / twitter:image), at build time or on first dev request.
// Results are cached for the life of the server/build.

const cache = new Map<string, Promise<string | null>>();

const ATTRS = [
  /<meta[^>]+(?:property|name)=["']og:image(?::secure_url)?["'][^>]*content=["']([^"']+)["']/i,
  /<meta[^>]+content=["']([^"']+)["'][^>]*(?:property|name)=["']og:image(?::secure_url)?["']/i,
  /<meta[^>]+(?:property|name)=["']twitter:image(?::src)?["'][^>]*content=["']([^"']+)["']/i,
  /<meta[^>]+content=["']([^"']+)["'][^>]*(?:property|name)=["']twitter:image(?::src)?["']/i,
  /<link[^>]+rel=["']image_src["'][^>]*href=["']([^"']+)["']/i,
];

export function extractImage(html: string, pageUrl: string): string | null {
  for (const re of ATTRS) {
    const m = html.match(re);
    if (m?.[1]) {
      try {
        return new URL(m[1].replace(/&amp;/g, "&").trim(), pageUrl).href;
      } catch {
        /* try next pattern */
      }
    }
  }
  return null;
}

async function fetchImage(url: string): Promise<string | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      redirect: "follow",
      headers: {
        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36",
        accept: "text/html,application/xhtml+xml",
        "accept-language": "en-IN,en;q=0.9",
      },
    });
    if (!res.ok) return null;
    // The meta tags are in <head>, so the first ~300 KB is plenty.
    const reader = res.body?.getReader();
    if (!reader) return extractImage(await res.text(), url);
    let html = "";
    const dec = new TextDecoder();
    while (html.length < 300_000) {
      const { done, value } = await reader.read();
      if (done) break;
      html += dec.decode(value, { stream: true });
      if (/<\/head>/i.test(html)) break;
    }
    reader.cancel().catch(() => {});
    return extractImage(html, url);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function ogImage(url: string): Promise<string | null> {
  if (!cache.has(url)) cache.set(url, fetchImage(url));
  return cache.get(url)!;
}

/** First image found among several article URLs, tried in order. */
export async function firstImage(urls: string[]): Promise<string | null> {
  const results = await Promise.all(urls.map(ogImage));
  return results.find(Boolean) ?? null;
}
