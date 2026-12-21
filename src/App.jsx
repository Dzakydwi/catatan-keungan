// src/App.jsx (PR #1 — Integrasi TransactionForm + TransactionList)
import { useState, useEffect } from 'react';
import './App.css';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import SummaryCards from './components/SummaryCards';

const STORAGE_KEY = 'catatan-keuangan-data';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            title: 'Gaji Bulanan',
            amount: 5000000,
            type: 'Pemasukan',
            category: 'Gaji',
            date: '2026-12-21',
          },
          {
            id: 2,
            title: 'Makan Siang',
            amount: 35000,
            type: 'Pengeluaran',
            category: 'Makan',
            date: '2026-12-21',
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (newTransaction) => {
    setTransactions([...transactions, newTransaction]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter((tx) => tx.id !== id));
  };

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Catatan Keuangan Pribadi (Web)</h1>
        <p>Spec-Driven Vibe Coding, GitHub Workflow &amp; Vercel</p>
      </header>

      <SummaryCards transactions={transactions} />

      <section className="kartu">
        <h2>Tambah Transaksi Baru</h2>
        <TransactionForm onAddTransaction={handleAddTransaction} />
      </section>

      <section className="kartu">
        <h2>Riwayat Transaksi</h2>
        <TransactionList
          transactions={transactions}
          onDeleteTransaction={handleDeleteTransaction}
        />
      </section>
    </div>
  );
}

export default App;
