# Portfolio DevOps (React + Vite)

Stack: React 18, Vite, framer-motion (animasi), Lenis (smooth scroll), react-icons.

## Menjalankan
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # hasil di dist/
npm run preview
```

## Mengisi konten
Semua konten ada di `src/data/portfolio.js`.
- Foto / CV / sertifikat: taruh di `public/assets/` (cv.pdf, photo.*, certs/*) lalu ubah path-nya di file data (diawali `/assets/...`).
- Foto terbaik: PNG/WebP berlatar polos atau transparan; tepinya otomatis memudar ke background.
- GitHub: ubah `github.username`; isi `github.pinned` untuk memilih repo tertentu.
- Sosmed: edit array `socials`.

## Fitur "smooth"
- Smooth scroll berinersia (Lenis) + scroll ke section yang halus saat klik menu
- Progress bar scroll di atas halaman
- Judul hero naik dari balik garis, parallax foto, elemen muncul bertahap saat di-scroll
- Pill menu aktif yang bergeser mengikuti section (shared layout animation)
- Ganti tema dengan transisi lingkaran dari titik klik (View Transitions API, fallback otomatis)
- Lightbox sertifikat: transisi geser, swipe/drag, panah keyboard, Esc untuk menutup
- Menghormati pengaturan "reduce motion" di OS (animasi & smooth scroll dikurangi/dimatikan)

## Deploy ke Vercel
Push ke GitHub → vercel.com → Add New → Project → import repo.
Framework terdeteksi otomatis sebagai Vite (Build: `npm run build`, Output: `dist`).
