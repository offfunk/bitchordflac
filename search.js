// Daftar mirror API Hi-Fi publik (Tidal / Qobuz lossless)
const MIRRORS = [
  'https://tidal.401658.xyz',
  'https://triton.squid.wtf',
  'https://hifi.geeked.wtf'
];

async function fetchWithFallback(path) {
  for (const base of MIRRORS) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(`${base}${path}`, { signal: controller.signal });
      clearTimeout(timeout);
      if (res.ok) return await res.json();
    } catch (_) {
      // Lanjut ke mirror berikutnya jika gagal/timeout
    }
  }
  return null;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const query = (req.query.q || '').trim();
  if (!query) return res.status(200).json({ tracks: [] });

  const data = await fetchWithFallback(`/search/?s=${encodeURIComponent(query)}`);
  const items = data?.data?.items || data?.items || data?.tracks || [];

  const tracks = items.slice(0, 10).map((item) => {
    const artists = Array.isArray(item.artists)
      ? item.artists.map((a) => a.name).join(', ')
      : item.artist?.name || item.artist || 'Unknown Artist';

    return {
      id: String(item.id),
      title: item.title || 'Unknown Title',
      artist: artists,
      album: item.album?.title || item.album || '',
      duration: Math.round(item.duration || 0),
      quality: 'FLAC Lossless'
    };
  });

  res.status(200).json({ tracks });
}
