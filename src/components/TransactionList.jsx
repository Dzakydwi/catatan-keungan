// src/components/TransactionList.jsx (PR #1 — Daftar & Filter Transaksi)
import { useState } from 'react';

const formatRupiah = (angka) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(angka);

function TransactionList({ transactions, onDeleteTransaction }) {
  const [filter, setFilter] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const kataKunci = searchQuery.trim().toLowerCase();

  const filteredTransactions = transactions.filter((tx) => {
    const cocokJenis =
      filter === 'Semua' ||
      (filter === 'Pemasukan' && tx.type === 'Pemasukan') ||
      (filter === 'Pengeluaran' && tx.type === 'Pengeluaran');

    const cocokCari =
      kataKunci === '' ||
      tx.title.toLowerCase().includes(kataKunci) ||
      tx.category.toLowerCase().includes(kataKunci);

    return cocokJenis && cocokCari;
  });

  return (
    <div>
      <div className="baris" style={{ marginBottom: '12px' }}>
        <input
          className="input"
          type="text"
          placeholder="Cari keterangan atau kategori transaksi..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="baris" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="baris">
          {['Semua', 'Pemasukan', 'Pengeluaran'].map((jenis) => (
            <button
              key={jenis}
              type="button"
              className={`tombol tombol-filter ${filter === jenis ? 'aktif' : ''}`}
              onClick={() => setFilter(jenis)}
            >
              {jenis}
            </button>
          ))}
        </div>
        <span style={{ fontSize: '13px', color: '#4B5563' }}>
          Menampilkan {filteredTransactions.length} dari {transactions.length} transaksi
        </span>
      </div>

      {filteredTransactions.length === 0 ? (
        <p className="kosong">Belum ada transaksi pada kategori ini.</p>
      ) : (
        <ul className="daftar-transaksi">
          {filteredTransactions.map((tx) => (
            <li key={tx.id} className="item-transaksi">
              <div className="info-transaksi">
                <div className="judul-transaksi">{tx.title}</div>
                <div className="meta-transaksi">
                  {tx.category} • {tx.date}
                </div>
              </div>

              <div className="aksi-transaksi">
                <span className={`badge badge-${tx.type}`}>{tx.type}</span>
                <span
                  className={`nominal-transaksi ${
                    tx.type === 'Pemasukan' ? 'nilai-masuk' : 'nilai-keluar'
                  }`}
                >
                  {tx.type === 'Pemasukan' ? '+' : '-'} {formatRupiah(tx.amount)}
                </span>
                <button
                  type="button"
                  className="tombol tombol-hapus"
                  onClick={() => onDeleteTransaction(tx.id)}
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TransactionList;
