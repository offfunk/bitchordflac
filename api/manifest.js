export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  res.status(200).json({
    id: 'com.personal.hifi.lossless',
    name: 'HiFi Lossless (Tidal & Qobuz)',
    version: '1.0.0',
    description: 'Addon streaming Lossless FLAC pribadi untuk BitChord',
    resources: ['search', 'stream'],
    allowDownloads: 1,
    checkValidLossless: 1
  });
}
