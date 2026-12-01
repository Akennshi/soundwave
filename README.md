# SoundWave (Ide 21)
Prototipe Next.js + TypeScript, mobile-first (360 / 768 / 1280).
## Jalankan
npm install && npm run dev  → http://localhost:3000
## Login demo
Email valid apa saja + sandi minimal 6 karakter. Sesi disimpan di localStorage.
## Struktur
app/ (layout, page, css) · components/Login.tsx, Shell.tsx · lib/data.ts (data dummy, siap diganti API)

## Menambah lagu
Tambahkan objek baru di lib/data.ts. Untuk suara asli, taruh file .mp3 di public/audio lalu isi src: "/audio/nama-file.mp3".
