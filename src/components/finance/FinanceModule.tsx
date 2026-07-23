import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DonationRecord, ExpenseRecord } from '../../types';
import { printFormattedReport, exportToCSV } from '../../utils/exportUtils';
import { Coins, Plus, FileText, Download, TrendingUp, Receipt, ShieldCheck, X } from 'lucide-react';

export const FinanceModule: React.FC = () => {
  const { donations, expenses, addDonationRecord, addExpenseRecord, currentUser, t } = useApp();

  const [activeTab, setActiveTab] = useState<'Donations' | 'Expenses'>('Donations');
  const [isDonationModal, setIsDonationModal] = useState(false);
  const [isExpenseModal, setIsExpenseModal] = useState(false);

  // Donation Form
  const [donorName, setDonorName] = useState('');
  const [donType, setDonType] = useState<DonationRecord['type']>('Cash');
  const [donAmount, setDonAmount] = useState('');
  const [donPurpose, setDonPurpose] = useState('');

  // Expense Form
  const [expTitle, setExpTitle] = useState('');
  const [expCategory, setExpCategory] = useState<ExpenseRecord['category']>('Event Logistics');
  const [expAmount, setExpAmount] = useState('');

  const totalExpense = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  const canRecord = ['Admin', 'Super Admin', 'Coordinator'].includes(currentUser.role);

  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName || !donAmount) return;
    addDonationRecord({
      donorName,
      type: donType,
      amountOrItem: donAmount,
      purpose: donPurpose || 'General Relief',
      status: 'Received',
      recordedBy: currentUser.name
    });
    setDonorName('');
    setDonAmount('');
    setIsDonationModal(false);
  };

  const handleExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expTitle || !expAmount) return;
    addExpenseRecord({
      title: expTitle,
      category: expCategory,
      amount: Number(expAmount),
      approvedBy: currentUser.name
    });
    setExpTitle('');
    setExpAmount('');
    setIsExpenseModal(false);
  };

  const handlePrintFinanceReport = () => {
    const donationRows = donations.map(d => `<tr><td>${d.donorName}</td><td>${d.type}</td><td>${d.amountOrItem}</td><td>${d.purpose}</td><td>${d.date}</td></tr>`).join('');
    const expenseRows = expenses.map(e => `<tr><td>${e.title}</td><td>${e.category}</td><td>₹ ${e.amount}</td><td>${e.approvedBy}</td><td>${e.date}</td></tr>`).join('');

    const html = `
      <h3>Manual Donation Audit Ledger</h3>
      <table>
        <thead><tr><th>Donor</th><th>Type</th><th>Amount / Items</th><th>Purpose</th><th>Date</th></tr></thead>
        <tbody>${donationRows}</tbody>
      </table>
      <h3 style="margin-top: 24px;">Expense Audit Ledger (Total Spent: ₹ ${totalExpense.toLocaleString()})</h3>
      <table>
        <thead><tr><th>Expense Title</th><th>Category</th><th>Amount</th><th>Approved By</th><th>Date</th></tr></thead>
        <tbody>${expenseRows}</tbody>
      </table>
    `;
    printFormattedReport('JanSeva Community Financial Audit Report 2026', html);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Coins className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">{t('finance')}</h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manual donation logging (cash, in-kind, bank) & transparent expense management audit trail.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handlePrintFinanceReport}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl"
          >
            <Download className="w-4 h-4" />
            <span>Export Financial Audit PDF</span>
          </button>

          {canRecord && (
            <button
              onClick={() => activeTab === 'Donations' ? setIsDonationModal(true) : setIsExpenseModal(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>{activeTab === 'Donations' ? 'Record Donation Entry' : 'Add Expense Bill'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-md space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-100">Donations Received (Manual Audit)</p>
          <p className="text-2xl font-black">{donations.length} Verified Entries</p>
          <p className="text-[11px] text-emerald-100/90">Includes in-kind dry rations & financial contributions</p>
        </div>

        <div className="p-5 rounded-3xl bg-gradient-to-r from-amber-600 to-rose-600 text-white shadow-md space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-100">Total Operational Expenditure</p>
          <p className="text-2xl font-black">₹ {totalExpense.toLocaleString()}</p>
          <p className="text-[11px] text-amber-100/90">Banners, medical supplies, food distribution & logistics</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('Donations')}
          className={`pb-3 px-4 text-xs font-bold border-b-2 transition-all ${
            activeTab === 'Donations'
              ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Donation Records ({donations.length})
        </button>
        <button
          onClick={() => setActiveTab('Expenses')}
          className={`pb-3 px-4 text-xs font-bold border-b-2 transition-all ${
            activeTab === 'Expenses'
              ? 'border-amber-600 text-amber-600 dark:text-amber-400'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Expense Bills & Receipts ({expenses.length})
        </button>
      </div>

      {/* Donations View */}
      {activeTab === 'Donations' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Manual Inflow Registry</h3>
            <button onClick={() => exportToCSV('JanSeva_Donation_Records', donations)} className="text-xs font-bold text-sky-600">Export CSV</button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {donations.map(don => (
              <div key={don.id} className="p-4 flex items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{don.donorName}</p>
                  <p className="text-[11px] text-slate-500">{don.purpose} • Recorded by {don.recordedBy}</p>
                </div>
                <div className="text-right">
                  <p className="font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">{don.amountOrItem}</p>
                  <span className="px-2 py-0.5 text-[9px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded uppercase">
                    {don.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Expenses View */}
      {activeTab === 'Expenses' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Expense Bills & Vouchers</h3>
            <button onClick={() => exportToCSV('JanSeva_Expense_Records', expenses)} className="text-xs font-bold text-amber-600">Export CSV</button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {expenses.map(exp => (
              <div key={exp.id} className="p-4 flex items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{exp.title}</p>
                  <p className="text-[11px] text-slate-500">{exp.category} • Approved by {exp.approvedBy}</p>
                </div>
                <div className="text-right">
                  <p className="font-extrabold text-rose-600 dark:text-rose-400 text-sm">₹ {exp.amount}</p>
                  <span className="text-[10px] text-slate-400 font-mono">{exp.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal: Record Donation */}
      {isDonationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Record Manual Donation Entry</h2>
              <button onClick={() => setIsDonationModal(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>

            <form onSubmit={handleDonationSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Donor / Organization Name</label>
                <input
                  type="text"
                  value={donorName}
                  onChange={e => setDonorName(e.target.value)}
                  placeholder="e.g. Rotary Club Dadar"
                  required
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Type</label>
                  <select
                    value={donType}
                    onChange={e => setDonType(e.target.value as any)}
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  >
                    <option value="Cash">Cash</option>
                    <option value="In-Kind">In-Kind (Goods/Rations)</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Amount / Goods Description</label>
                  <input
                    type="text"
                    value={donAmount}
                    onChange={e => setDonAmount(e.target.value)}
                    placeholder="e.g. ₹ 25,000 OR 100 Blanket Kits"
                    required
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Target Drive / Purpose</label>
                <input
                  type="text"
                  value={donPurpose}
                  onChange={e => setDonPurpose(e.target.value)}
                  placeholder="e.g. Monsoon Relief Food Drive"
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-md"
              >
                Record Entry
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Record Expense */}
      {isExpenseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Record Expense Voucher</h2>
              <button onClick={() => setIsExpenseModal(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>

            <form onSubmit={handleExpenseSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Expense Title</label>
                <input
                  type="text"
                  value={expTitle}
                  onChange={e => setExpTitle(e.target.value)}
                  placeholder="e.g. Banner Vinyl Printing for Health Camp"
                  required
                  className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Category</label>
                  <select
                    value={expCategory}
                    onChange={e => setExpCategory(e.target.value as any)}
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  >
                    <option value="Event Logistics">Event Logistics</option>
                    <option value="Food & Water">Food & Water</option>
                    <option value="Printing & Banners">Printing & Banners</option>
                    <option value="Medical Supplies">Medical Supplies</option>
                    <option value="Transportation">Transportation</option>
                    <option value="Miscellaneous">Miscellaneous</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Amount (₹)</label>
                  <input
                    type="number"
                    value={expAmount}
                    onChange={e => setExpAmount(e.target.value)}
                    placeholder="3500"
                    required
                    className="w-full mt-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-amber-600 text-white font-bold text-xs rounded-xl shadow-md"
              >
                Log Expense Voucher
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
