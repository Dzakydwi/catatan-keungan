// src/components/TransactionForm.jsx (Iterasi 1 — Fondasi Awal)
import { useState } from 'react';

const KATEGORI_LIST = [
  'Gaji',
  'Makan',
  'Transportasi',
  'Tagihan',
  'Hiburan',
  'Lainnya',
];

function TransactionForm({ onAddTransaction }) {
  const today = new Date().toISOString().slice(0, 10);

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('Pengeluaran');
  const [category, setCategory] = useState('Makan');
  const [date, setDate] = useState(today);

  const terlaluPanjang = title.length > 60;
  const nominalAngka = Number(amount);
  const nominalTidakValid = !amount || Number.isNaN(nominalAngka) || nominalAngka <= 0;
  const tidakValid = title.trim() === '' || terlaluPanjang || nominalTidakValid || !date;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tidakValid) return;

    onAddTransaction({
      id: Date.now(),
      title: title.trim(),
      amount: nominalAngka,
      type,
      category,
      date,
    });

    setTitle('');
    setAmount('');
    setType('Pengeluaran');
    setCategory('Makan');
    setDate(today);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="baris" style={{ marginBottom: '10px' }}>
        <input
          className="input"
          type="text"
          placeholder="Keterangan transaksi (maks. 60 karakter)..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="input input-nominal"
          type="number"
          min="1"
          placeholder="Nominal (Rp)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="baris">
        <select
          className="select"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="Pemasukan">Pemasukan</option>
          <option value="Pengeluaran">Pengeluaran</option>
        </select>

        <select
          className="select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {KATEGORI_LIST.map((kat) => (
            <option key={kat} value={kat}>
              {kat}
            </option>
          ))}
        </select>

        <input
          className="input"
          style={{ flex: '0 1 160px', minWidth: '140px' }}
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button className="tombol" type="submit" disabled={tidakValid}>
          Tambah
        </button>
      </div>

      {terlaluPanjang && (
        <p className="galat">
          Keterangan maksimal 60 karakter ({title.length}/60).
        </p>
      )}
    </form>
  );
}

export default TransactionForm;
