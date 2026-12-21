# Product Requirements Document (PRD) — Catatan Keuangan Pribadi

## 1. Tujuan Produk
Membangun aplikasi **Catatan Keuangan Pribadi** berbasis React untuk mencatat transaksi pemasukan dan pengeluaran harian, memantau ringkasan saldo secara real-time, memfilter serta mencari riwayat transaksi, dan menyimpan data secara otomatis di browser menggunakan `localStorage`.

## 2. Pembagian Modul Fitur (Iteratif — Sesuai Alur Pull Request)

### Iterasi 1 (Fondasi Awal — `main`): `src/components/TransactionForm.jsx`
- Input teks keterangan transaksi (`title`), wajib diisi, maksimal 60 karakter.
- Input nominal uang (`amount`), berupa angka positif (`> 0`).
- Dropdown jenis transaksi (`type`): `"Pemasukan"` atau `"Pengeluaran"`.
- Dropdown kategori (`category`): `"Gaji"`, `"Makan"`, `"Transportasi"`, `"Tagihan"`, `"Hiburan"`, `"Lainnya"`.
- Input tanggal (`date`), default tanggal hari ini (`YYYY-MM-DD`).
- Tombol submit nonaktif (`disabled`) jika keterangan kosong, lebih dari 60 karakter, atau nominal tidak valid (`<= 0`).
- Saat dikirim, memanggil prop `onAddTransaction(newTransaction)` lalu mereset formulir.

### Iterasi 2 (PR #1 — `fitur/daftar-dan-filter-transaksi`): `src/components/TransactionList.jsx`
- Menerima props: `transactions` dan `onDeleteTransaction`.
- Menyediakan 3 tombol filter lokal berdasarkan jenis: `"Semua"`, `"Pemasukan"`, dan `"Pengeluaran"`.
- Menampilkan badge warna jenis transaksi (`Pemasukan` hijau, `Pengeluaran` merah), kategori, tanggal, serta format nominal Rupiah (`Rp`).
- Menyediakan tombol hapus per transaksi.
- Menampilkan pesan informatif jika daftar transaksi pada filter tersebut kosong.

### Iterasi 3 (PR #2 — `fitur/ringkasan-saldo`): `src/components/SummaryCards.jsx`
- Menerima prop: `transactions`.
- Menghitung dan menampilkan 3 kartu ringkasan keuangan:
  1. **Total Pemasukan** (warna hijau)
  2. **Total Pengeluaran** (warna merah)
  3. **Saldo Akhir** (`Total Pemasukan - Total Pengeluaran`)
- Menggunakan pemformatan mata uang Rupiah (`Intl.NumberFormat('id-ID')`).

### Iterasi 4 (PR #3 — `fitur/pencarian-transaksi`): Fitur Pencarian di `src/App.jsx` & `src/components/TransactionList.jsx`
- Menambahkan input pencarian (`searchQuery`) berdasarkan kata kunci keterangan (`title`) atau kategori (`category`).
- Pencarian bekerja secara real-time dan terintegrasi dengan filter `"Semua"`, `"Pemasukan"`, dan `"Pengeluaran"`.

## 3. Kontrak Struktur Data (WAJIB DIPATUHI AI & PENGEMBANG)
State array `transactions` di `src/App.jsx` menyimpan objek dengan kunci persis berikut:
```json
{
  "id": 1734230000000,
  "title": "Gaji Bulanan",
  "amount": 5000000,
  "type": "Pemasukan",
  "category": "Gaji",
  "date": "2026-12-21"
}
```

## 4. Kriteria Penerimaan (Acceptance Criteria)
1. Pembaruan state array wajib immutable (`[...transactions, newTransaction]`, `.map()`, `.filter()`).
2. Data `transactions` tersimpan otomatis di `localStorage` dengan kunci `"catatan-keuangan-data"`.
3. Seluruh komponen anak berada di `src/components/` dengan ekstensi `.jsx` dan gaya dari `src/App.css`.
4. Proyek lolos `npm run build` tanpa error maupun warning dan berjalan baik di Vercel.
