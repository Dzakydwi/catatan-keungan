// src/components/SummaryCards.jsx (PR #2 — Ringkasan Saldo)
const formatRupiah = (angka) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(angka);

function SummaryCards({ transactions }) {
  const totalPemasukan = transactions
    .filter((tx) => tx.type === 'Pemasukan')
    .reduce((acc, tx) => acc + tx.amount, 0);

  const totalPengeluaran = transactions
    .filter((tx) => tx.type === 'Pengeluaran')
    .reduce((acc, tx) => acc + tx.amount, 0);

  const saldoAkhir = totalPemasukan - totalPengeluaran;

  return (
    <section className="ringkasan-grid">
      <div className="kartu-ringkasan">
        <div className="label">Total Pemasukan</div>
        <div className="nilai nilai-masuk">{formatRupiah(totalPemasukan)}</div>
      </div>

      <div className="kartu-ringkasan">
        <div className="label">Total Pengeluaran</div>
        <div className="nilai nilai-keluar">{formatRupiah(totalPengeluaran)}</div>
      </div>

      <div className="kartu-ringkasan">
        <div className="label">Saldo Akhir</div>
        <div
          className={`nilai ${
            saldoAkhir < 0 ? 'nilai-keluar' : 'nilai-saldo'
          }`}
        >
          {formatRupiah(saldoAkhir)}
        </div>
      </div>
    </section>
  );
}

export default SummaryCards;
