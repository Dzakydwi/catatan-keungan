# Aturan Teknis Proyek (AI & Developer Guardrails)

1. Gunakan React Functional Components berekstensi `.jsx` (tanpa TypeScript).
2. Dilarang menginstal library CSS atau ikon eksternal; gunakan class dari `src/App.css`.
3. Simpan seluruh komponen anak di dalam direktori `src/components/`.
4. Gunakan nama prop dan kunci objek JSON persis seperti tertulis di `PRD.md` bagian 3 (`id`, `title`, `amount`, `type`, `category`, `date`).
5. Pembaruan state array wajib bersifat immutable (gunakan spread operator, `.filter()`, `.map()`).
6. Pastikan tidak ada unused imports atau variabel agar `npm run build` dan linter bersih tanpa warning.
