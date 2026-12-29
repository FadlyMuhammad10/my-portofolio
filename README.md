# Muhammad Fadly Hidayat — Portfolio

Halaman utama personal portfolio dengan Next.js App Router, TypeScript, Tailwind CSS, dan Lucide. Desain mengikuti HTML referensi: tema gelap, aksen biru, dan bagian Hero, About, Featured Projects, Technical Skills, serta Contact.

## Menjalankan proyek

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Untuk validasi dan production:

```bash
npm run lint
npm run build
npm start
```

Build pertama memerlukan akses internet untuk mengunduh Red Hat Text, Radio Canada Big, dan Fira Code melalui `next/font/google`. Font kemudian disajikan oleh aplikasi sendiri.

## Struktur

- `app/page.tsx`: komposisi halaman utama (Server Component).
- `app/projects/layout.tsx`: header, navigasi kembali ke beranda, dan footer untuk halaman proyek.
- `app/projects/go-chat-service/page.tsx`: case study Go Chat Service di `/projects/go-chat-service`.
- `app/projects/storewell-api/page.tsx`: case study Storewell di `/projects/storewell-api`.
- `app/layout.tsx`: font dan metadata SEO/Open Graph.
- `app/globals.css`: token warna, tipografi, dan gaya global.
- `components/portfolio/`: komponen per bagian dan kartu yang dapat digunakan ulang. Hanya `site-header.tsx` yang menjadi Client Component untuk menu mobile.
- `data/portfolio.ts`: profil, navigasi, proyek, skills, dan kontak.
- `data/case-studies/go-chat-service.ts`: konten, diagram, dan konfigurasi screenshot case study Go Chat.
- `data/case-studies/storewell-api.ts`: konten, diagram, dan konfigurasi screenshot Storewell.
- `data/case-studies/types.ts`: tipe hero dan gambar yang dipakai bersama oleh kedua case study.
- `components/case-study/`: komponen section, hero, figure, dan grid detail case study.
- `public/images/projects/`: gambar proyek dari referensi, termasuk gambar Storewell yang diekstrak dari HTML. Keduanya ditampilkan melalui `next/image`.

## Mengganti konten

Edit `data/portfolio.ts` untuk mengubah profil, summary (`profile.description`), About (`about`), tautan sosial, daftar proyek, atau skills. Pengantar bagian lainnya ada di komponen masing-masing. Metadata di `app/layout.tsx` mengikuti nama, role, dan summary profil.

- **CV:** letakkan PDF di `public/cv/`, lalu isi `profile.cvHref` dengan `/cv/nama-file.pdf`. Selama nilainya `null`, tombol menampilkan **Request CV** dan membuka email.
- **Case study:** isi `caseStudyHref` pada proyek dengan URL yang sudah tersedia. Selama nilainya `null`, kartu menampilkan **Case study coming soon**.
- **Go Chat:** sudah terhubung ke `/projects/go-chat-service`. Edit konten di `data/case-studies/go-chat-service.ts`. Untuk screenshot aplikasi, isi `applicationScreenshot` dengan `src`, `alt`, `width`, `height`, dan `caption`; asetnya diletakkan di `public/`. Diagram dapat diklik untuk dibuka dalam ukuran penuh.
- Halaman **Storewell** di `/projects/storewell-api` menggunakan daftar teknologi dari `storewellProject.technologies` di `data/portfolio.ts`. Edit konten dan `applicationScreenshot` di `data/case-studies/storewell-api.ts`.
- Alamat email, profil sosial, dan URL repository mengikuti HTML referensi; sesuaikan jika diperlukan sebelum publikasi.

Tidak ada dependency UI tambahan. Menu mobile mendukung Escape, klik di luar menu, dan penutupan setelah memilih bagian. Tersedia skip link, fokus keyboard, dan dukungan reduced motion.
