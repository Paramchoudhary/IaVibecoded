const CORS_PROXIES = [
  (url) => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
  (url) => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(url)}`,
  (url) => `https://corsproxy.io/?${encodeURIComponent(url)}`,
];

function normalizeUrl(input) {
  let url = input.trim();
  if (!url) return null;
  if (!/^https?:\/\//i.test(url)) {
    url = 'https://' + url;
  }
  try {
    const parsed = new URL(url);
    return parsed.href;
  } catch {
    return null;
  }
}

export async function fetchWebsiteSource(rawUrl, onStatus) {
  const url = normalizeUrl(rawUrl);
  if (!url) {
    throw new Error('Invalid URL. Please enter a valid website address.');
  }

  for (let i = 0; i < CORS_PROXIES.length; i++) {
    const proxyUrl = CORS_PROXIES[i](url);
    onStatus?.(`Fetching source via proxy ${i + 1}/${CORS_PROXIES.length}...`);

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);

      const response = await fetch(proxyUrl, {
        signal: controller.signal,
        headers: { Accept: 'text/html,*/*' },
      });

      clearTimeout(timeout);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const contentType = response.headers.get('content-type') || '';
      const text = await response.text();

      if (!text || text.trim().length < 20) {
        throw new Error('Empty response');
      }

      onStatus?.('Source code fetched successfully!');
      return {
        source: text,
        url,
        fetchedVia: `proxy ${i + 1}`,
        isHtml: contentType.includes('html') || text.trim().startsWith('<!') || text.trim().startsWith('<html'),
      };
    } catch (err) {
      if (i === CORS_PROXIES.length - 1) {
        throw new Error(
          `Could not fetch source code from "${rawUrl}". The site may block automated requests. Try pasting the source code manually instead.`
        );
      }
    }
  }
}

export { normalizeUrl };
