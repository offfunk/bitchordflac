const MIRRORS = [
  'https://tidal.401658.xyz',
  'https://triton.squid.wtf',
  'https://hifi.geeked.wtf'
];

async function fetchStream(id) {
  for (const base of MIRRORS) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6000);
      // Meminta kualitas HI_RES_LOSSLESS atau LOSSLESS
      const res = await fetch(`${base}/track/?id=${encodeURIComponent(id)}&quality=HI_RES_LOSSLESS`, {
        signal: controller.signal
      });
      clearTimeout(timeout);
      if (res.ok) return await res.json();
    } catch (_) {
      // Coba mirror berikutnya
    }
  }
  return null;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const { id } = req.query;
  if (!id) return res.status(400).json({ error: 'Missing track ID' });

  const raw = await fetchStream(id);
  const payload = raw?.data || raw;

  // Ekstrak direct stream URL dari response mirror
  let streamUrl = payload?.OriginalTrackUrl || payload?.url || payload?.streamUrl;

  if (!streamUrl && Array.isArray(payload) && payload.length > 0) {
    streamUrl = payload[0]?.OriginalTrackUrl || payload[0]?.url;
  }

  // Fallback decode manifest base64 jika mirror mengembalikan BTS manifest
  if (!streamUrl && payload?.manifest) {
    try {
      const decoded = JSON.parse(Buffer.from(payload.manifest, 'base64').toString('utf8'));
      if (decoded?.urls?.[0]) streamUrl = decoded.urls[0];
    } catch (_) {}
  }

  if (!streamUrl) {
    return res.status(404).json({ error: 'Lossless stream tidak ditemukan' });
  }

  const bitDepth = payload?.bitDepth || (payload?.audioQuality === 'HI_RES_LOSSLESS' ? 24 : 16);
  const sampleRate = payload?.sampleRate || (bitDepth === 24 ? 96000 : 44100);

  res.status(200).json({
    url: streamUrl,
    codec: 'flac',
    container: 'flac',
    manifest: 'none',
    sampleRate,
    bitDepth,
    bitrate: bitDepth === 24 ? 2304 : 1411
  });
}
