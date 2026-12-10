# BitChord Lossless FLAC Addon (Siap Deploy)

Paket ini sudah siap di-deploy ke Vercel secara gratis tanpa akun Tidal/Qobuz berbayar.

## Cara Deploy (Cuma 2 Menit):
1. Ekstrak file ZIP ini.
2. Buat repository baru di GitHub (https://github.com/new) dengan nama bebas, misalnya `bitchord-flac`.
3. Upload semua isi folder ini (`package.json`, `vercel.json`, dan folder `api`) ke repository tersebut.
4. Buka https://vercel.com, login dengan GitHub, klik **Add New -> Project**, pilih repo `bitchord-flac`, lalu klik **Deploy**.
5. Setelah muncul link domain (contoh: `https://bitchord-flac.vercel.app`), tambahkan `/manifest.json` di belakangnya:
   `https://bitchord-flac.vercel.app/manifest.json`
6. Tempelkan link tersebut ke aplikasi BitChord (Settings -> Sources / Addons) dan geser ke posisi paling atas.
