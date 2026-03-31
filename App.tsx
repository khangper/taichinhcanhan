
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import useLocalStorage from './useLocalStorage';
import { 
  Transaction, 
  TransactionType, 
  FinancialGoal, 
  View, 
  DashboardStats, 
  Debt
} from './types';
import { CATEGORIES, FORMAT_CURRENCY } from './constants';
import { getFinancialAdvice } from './geminiService';

// Component con
import Sidebar from './Sidebar';
import DashboardPage from './DashboardPage';
import TransactionsPage from './TransactionsPage';
import GoalsPage from './GoalsPage';
import AIAdvisorPage from './AIAdvisorPage';
import DebtPage from './DebtPage';

const App: React.FC = () => {
  const [view, setView] = useState<View>('dashboard');
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('finvise_theme', 'light');
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('finvise_transactions', []);
  const [goals, setGoals] = useLocalStorage<FinancialGoal[]>('finvise_goals', []);
  const [balance, setBalance] = useState<number>(0);
  const [debtsOwed, setDebtsOwed] = useLocalStorage<Debt[]>('finvise_debts_owed', []);
  const [debtsOwedByOthers, setDebtsOwedByOthers] = useLocalStorage<Debt[]>('finvise_debts_owed_by_others', []);

  // Modals state
  const [showTxModal, setShowTxModal] = useState(false);
  const [isEditingTx, setIsEditingTx] = useState(false);
  const [editingTxId, setEditingTxId] = useState<string | null>(null);
  const [txForm, setTxForm] = useState<Omit<Transaction, 'id'>>({
    date: new Date().toISOString().split('T')[0],
    amount: 0,
    type: TransactionType.EXPENSE,
    category: CATEGORIES.EXPENSE[0],
    note: ''
  });

  const [showGoalModal, setShowGoalModal] = useState(false);
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [editingGoalId, setEditingGoalId] = useState<string | null>(null);
  const [goalForm, setGoalForm] = useState<Omit<FinancialGoal, 'id'>>({
    title: '',
    targetAmount: 0,
    currentAmount: 0,
    deadline: ''
  });

  const [showDeleteConfirmModal, setShowDeleteConfirmModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<{ id: string; type: 'goal' | 'transaction' } | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [draggedGoalId, setDraggedGoalId] = useState<string | null>(null);

  const [aiIntent, setAiIntent] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);




  // Derived Stats (useMemo for performance)
  const stats = useMemo<DashboardStats>(() => {
    let income = 0;
    let expense = 0;
    const breakdown: Record<string, number> = {};
    transactions.forEach(t => {
      if (t.type === TransactionType.INCOME) income += t.amount;
      else {
        expense += t.amount;
        breakdown[t.category] = (breakdown[t.category] || 0) + t.amount;
      }
    });
    return { totalIncome: income, totalExpense: expense, balance: income - expense, categoryBreakdown: breakdown };
  }, [transactions]);

  const chartDataMonthly = useMemo(() => {
    const months = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
    const currentYear = new Date().getFullYear();
    return months.map((m, i) => {
      const monthIncome = transactions
        .filter(t => new Date(t.date).getMonth() === i && new Date(t.date).getFullYear() === currentYear && t.type === TransactionType.INCOME)
        .reduce((sum, t) => sum + t.amount, 0);
      const monthExpense = transactions
        .filter(t => new Date(t.date).getMonth() === i && new Date(t.date).getFullYear() === currentYear && t.type === TransactionType.EXPENSE)
        .reduce((sum, t) => sum + t.amount, 0);
      return { name: m, Thu: monthIncome, Chi: monthExpense };
    });
  }, [transactions]);

  const pieData = useMemo(() => {
    return Object.entries(stats.categoryBreakdown).map(([name, value]) => ({ name, value }));
  }, [stats.categoryBreakdown]);

  // Callbacks
  const handleSaveTransaction = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (isEditingTx && editingTxId) {
      setTransactions(prev => prev.map(t => t.id === editingTxId ? { ...txForm, id: editingTxId } : t));
    } else {
      const id = Math.random().toString(36).substr(2, 9);
      setTransactions(prev => [{ ...txForm, id }, ...prev]);
    }
    setShowTxModal(false);
    setIsEditingTx(false);
  }, [isEditingTx, editingTxId, txForm]);

  const handleSaveGoal = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (isEditingGoal && editingGoalId) {
      setGoals(prev => prev.map(g => g.id === editingGoalId ? { ...goalForm, id: editingGoalId } : g));
    } else {
      const id = Math.random().toString(36).substr(2, 9);
      setGoals(prev => [...prev, { ...goalForm, id }]);
    }
    setShowGoalModal(false);
    setIsEditingGoal(false);
  }, [isEditingGoal, editingGoalId, goalForm]);

  const initiateDelete = useCallback((id: string, type: 'goal' | 'transaction') => {
    setItemToDelete({ id, type });
    setShowDeleteConfirmModal(true);
  }, []);

  const confirmDelete = useCallback(() => {
    if (itemToDelete) {
      if (itemToDelete.type === 'goal') setGoals(prev => prev.filter(g => g.id !== itemToDelete.id));
      else setTransactions(prev => prev.filter(t => t.id !== itemToDelete.id));
    }
    setShowDeleteConfirmModal(false);
    setItemToDelete(null);
  }, [itemToDelete]);

  const handleAiConsult = useCallback(async () => {
    if (!aiIntent.trim()) return;
    setIsAiLoading(true);
    setAiResponse(null);
    const advice = await getFinancialAdvice(transactions, goals, aiIntent);
    setAiResponse(advice);
    setIsAiLoading(false);
  }, [aiIntent, transactions, goals]);
// Trong App component
const handleEditDebt = (debt: Debt, isOwedByYou: boolean) => {
  const newDebt = prompt('Nhập lại tên người nợ hoặc bạn nợ:', debt.name);
  const newAmount = parseFloat(prompt('Nhập lại số tiền công nợ:', debt.amount.toString()) || '0');

  if (newDebt && !isNaN(newAmount)) {
    if (isOwedByYou) {
      // Cập nhật công nợ bạn đang nợ
      setDebtsOwed((prev) =>
        prev.map((d) => (d.name === debt.name ? { ...d, name: newDebt, amount: newAmount } : d))
      );
    } else {
      // Cập nhật công nợ người khác đang nợ bạn
      setDebtsOwedByOthers((prev) =>
        prev.map((d) => (d.name === debt.name ? { ...d, name: newDebt, amount: newAmount } : d))
      );
    }
  }
};

const handleDeleteDebt = (index: number, isOwedByYou: boolean) => {
  if (window.confirm('Bạn chắc chắn muốn xóa công nợ này?')) {
    if (isOwedByYou) {
      // Xóa công nợ bạn đang nợ
      setDebtsOwed((prev) => prev.filter((_, idx) => idx !== index));
    } else {
      // Xóa công nợ người khác đang nợ bạn
      setDebtsOwedByOthers((prev) => prev.filter((_, idx) => idx !== index));
    }
  }
};

  // View switch
  const renderView = () => {
    switch (view) {
      case 'dashboard':
        return <DashboardPage stats={stats} chartData={chartDataMonthly} pieData={pieData} />;
      case 'transactions':
        return <TransactionsPage transactions={transactions} onEdit={(tx) => {
          setIsEditingTx(true);
          setEditingTxId(tx.id);
          setTxForm({ date: tx.date, amount: tx.amount, type: tx.type, category: tx.category, note: tx.note });
          setShowTxModal(true);
        }} onDelete={(id) => initiateDelete(id, 'transaction')} />;
      case 'goals':
        return <GoalsPage 
          goals={goals} 
          onEdit={(goal) => {
            setIsEditingGoal(true);
            setEditingGoalId(goal.id);
            setGoalForm({ title: goal.title, targetAmount: goal.targetAmount, currentAmount: goal.currentAmount, deadline: goal.deadline });
            setShowGoalModal(true);
          }}
          onDragStart={(e, id) => { setIsDragging(true); setDraggedGoalId(id); e.dataTransfer.setData('goalId', id); }}
          onDragEnd={() => { setIsDragging(false); setDraggedGoalId(null); }}
          isDragging={isDragging}
          draggedGoalId={draggedGoalId}
          onDropOnTrash={(e) => {
            const id = e.dataTransfer.getData('goalId') || draggedGoalId;
            if (id) initiateDelete(id, 'goal');
            setIsDragging(false);
          }}
        />;
      case 'ai-advisor':
        return <AIAdvisorPage 
          aiIntent={aiIntent} 
          setAiIntent={setAiIntent} 
          onConsult={handleAiConsult} 
          aiResponse={aiResponse} 
          isLoading={isAiLoading} 
        />;
              case 'debt':
        return <DebtPage
  debtsOwed={debtsOwed}
  debtsOwedByOthers={debtsOwedByOthers}
  onEdit={handleEditDebt}
  onDelete={handleDeleteDebt}
  onAddDebt={handleAddDebt}
  
/>


      default:
        return null;
    }
  };


    // Export data function
  // const handleExportData = useCallback(() => {
  //   const currentDate = new Date().toISOString().split('T')[0];
  //   const data = { transactions, goals };
  //   const fileName = `financial_data_${currentDate}.json`;

  //   const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
  //   const link = document.createElement('a');
  //   link.href = URL.createObjectURL(blob);
  //   link.download = fileName;
  //   link.click();
  // }, [transactions, goals]);
  const handleExportData = useCallback(() => {
  const currentDate = new Date().toISOString().split('T')[0];
  
  // Lấy thông tin từ state, bao gồm cả công nợ
  const data = {
    transactions,
    goals,
    debtsOwed, // Công nợ bạn đang nợ
    debtsOwedByOthers, // Công nợ người khác đang nợ bạn
  };

  const fileName = `financial_data_${currentDate}.json`;

  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = fileName;
  link.click();
}, [transactions, goals, debtsOwed, debtsOwedByOthers]);
const handleAddDebt = (isOwedByYou: boolean, name: string, amount: number) => {
  if (isOwedByYou) {
    setDebtsOwed((prev) => [...prev, { name, amount }]);
  } else {
    setDebtsOwedByOthers((prev) => [...prev, { name, amount }]);
  }
};

  // Import data function
  // const handleImportData = useCallback((file: File) => {
  //   const reader = new FileReader();
  //   reader.onload = () => {
  //     const data = JSON.parse(reader.result as string);
  //     if (data.transactions && data.goals) {
  //       setTransactions(data.transactions);
  //       setGoals(data.goals);
  //     }
  //   };
  //   reader.readAsText(file);
  // }, []);
  const handleImportData = useCallback((file: File) => {
  const reader = new FileReader();
  reader.onload = () => {
    const data = JSON.parse(reader.result as string);

    if (data.transactions) {
      setTransactions(data.transactions);
    }
    if (data.goals) {
      setGoals(data.goals);
    }
    if (data.debtsOwed) {
      setDebtsOwed(data.debtsOwed); // Cập nhật công nợ bạn đang nợ
    }
    if (data.debtsOwedByOthers) {
      setDebtsOwedByOthers(data.debtsOwedByOthers); // Cập nhật công nợ người khác đang nợ bạn
    }
  };
  reader.readAsText(file);
}, []);



  const realBalance = useMemo(() => {
  const totalOwedByOthers = debtsOwedByOthers.reduce((acc, debt) => acc + debt.amount, 0);
  const totalOwed = debtsOwed.reduce((acc, debt) => acc + debt.amount, 0);

  const result = stats.balance + totalOwedByOthers - totalOwed;

  return result;
}, [debtsOwed, debtsOwedByOthers, balance]);


  return (
    <div className="flex bg-gray-50 dark:bg-gray-950 min-h-screen overflow-x-hidden transition-colors duration-300">
      {/* <Sidebar currentView={view} setView={setView} balance={stats.balance} /> */}
 <Sidebar
        currentView={view}
        setView={setView}
        balance={stats.balance}
        realBalance={realBalance}
        theme={theme}
        setTheme={setTheme}
        onExportData={handleExportData}
        onImportData={handleImportData}  // Pass the import handler here
      />
      <main className="flex-1 p-10 max-w-7xl mx-auto w-full">
        <header className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight capitalize">
              {view === 'ai-advisor' ? 'Cố vấn tài chính AI' : view}
            </h2>
            <p className="text-gray-400 dark:text-gray-500 font-medium mt-1 uppercase text-[10px] tracking-widest">{new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          <div className="flex space-x-3">
            {view === 'transactions' && (
              <button onClick={() => { setIsEditingTx(false); setTxForm({ date: new Date().toISOString().split('T')[0], amount: 0, type: TransactionType.EXPENSE, category: CATEGORIES.EXPENSE[0], note: '' }); setShowTxModal(true); }} className="bg-blue-600 hover:bg-blue-700 text-white font-black px-6 py-3 rounded-2xl shadow-xl shadow-blue-100 transition-all active:scale-95">
                + Giao dịch mới
              </button>
            )}
            {view === 'goals' && (
              <button onClick={() => { setIsEditingGoal(false); setGoalForm({ title: '', targetAmount: 0, currentAmount: 0, deadline: '' }); setShowGoalModal(true); }} className="bg-blue-600 hover:bg-blue-700 text-white font-black px-6 py-3 rounded-2xl shadow-xl shadow-blue-100 transition-all active:scale-95">
                + Mục tiêu mới
              </button>
            )}
          </div>
        </header>

        {renderView()}

        {/* Modals & Portals */}
        {showTxModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xl flex items-center justify-center z-[100] p-6 animate-fade-in">
            <div className="bg-white dark:bg-gray-900 w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden animate-scale-up border border-gray-100 dark:border-gray-800 transition-colors">
              <div className={`p-8 text-white flex justify-between items-center ${txForm.type === TransactionType.INCOME ? 'bg-green-600' : 'bg-blue-600'}`}>
                <h3 className="text-xl font-black">{isEditingTx ? 'Sửa giao dịch' : 'Giao dịch mới'}</h3>
                <button onClick={() => setShowTxModal(false)} className="text-3xl font-light hover:rotate-90 transition-transform">&times;</button>
              </div>
              <form onSubmit={handleSaveTransaction} className="p-10 space-y-8">
                <div className="flex bg-gray-100 dark:bg-gray-800 p-1.5 rounded-2xl">
                  <button type="button" onClick={() => setTxForm(p => ({ ...p, type: TransactionType.EXPENSE, category: CATEGORIES.EXPENSE[0] }))} className={`flex-1 py-3 rounded-xl font-black text-xs uppercase transition-all ${txForm.type === TransactionType.EXPENSE ? 'bg-white dark:bg-gray-700 text-red-600 dark:text-red-400 shadow-sm' : 'text-gray-400'}`}>Chi tiêu</button>
                  <button type="button" onClick={() => setTxForm(p => ({ ...p, type: TransactionType.INCOME, category: CATEGORIES.INCOME[0] }))} className={`flex-1 py-3 rounded-xl font-black text-xs uppercase transition-all ${txForm.type === TransactionType.INCOME ? 'bg-white dark:bg-gray-700 text-green-600 dark:text-green-400 shadow-sm' : 'text-gray-400'}`}>Thu nhập</button>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Số tiền (VND)</label>
                  <input type="number" required value={txForm.amount || ''} className="w-full text-4xl font-black border-b-4 border-gray-100 dark:border-gray-800 bg-transparent p-2 outline-none focus:border-blue-500 transition-colors dark:text-white" placeholder="0" onChange={e => setTxForm(p => ({...p, amount: Number(e.target.value)}))} />
                  <div className="flex space-x-2 mt-4">
                    {[1000, 10000, 100000].map(val => (
                      <button 
                        key={val}
                        type="button"
                        onClick={() => setTxForm(p => ({ ...p, amount: (p.amount || 0) + val }))}
                        className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-3 py-1.5 rounded-xl text-[10px] font-black hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      >
                        +{val.toLocaleString('vi-VN')}
                      </button>
                    ))}
                    <button 
                      type="button"
                      onClick={() => setTxForm(p => ({ ...p, amount: 0 }))}
                      className="bg-red-50 dark:bg-red-900/20 text-red-500 px-3 py-1.5 rounded-xl text-[10px] font-black hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Ngày</label>
                    <input type="date" value={txForm.date} onChange={e => setTxForm(p => ({...p, date: e.target.value}))} className="w-full bg-gray-50 dark:bg-gray-800 p-4 rounded-2xl font-bold outline-none dark:text-white" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Danh mục</label>
                    <select value={txForm.category} onChange={e => setTxForm(p => ({...p, category: e.target.value}))} className="w-full bg-gray-50 dark:bg-gray-800 p-4 rounded-2xl font-bold outline-none dark:text-white">
                      {(txForm.type === TransactionType.INCOME ? CATEGORIES.INCOME : CATEGORIES.EXPENSE).map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <input type="text" value={txForm.note} placeholder="Nhập ghi chú chi tiết..." className="w-full bg-gray-50 dark:bg-gray-800 p-4 rounded-2xl font-bold outline-none dark:text-white" onChange={e => setTxForm(p => ({...p, note: e.target.value}))} />
                <button type="submit" className={`w-full text-white py-5 rounded-3xl font-black shadow-2xl transition-all active:scale-95 ${txForm.type === TransactionType.INCOME ? 'bg-green-600' : 'bg-blue-600'}`}>
                  Lưu giao dịch
                </button>
              </form>
            </div>
          </div>
        )}

        {showGoalModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xl flex items-center justify-center z-[100] p-6 animate-fade-in">
            <div className="bg-white dark:bg-gray-900 w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden animate-scale-up border border-gray-100 dark:border-gray-800 transition-colors">
              <div className="bg-indigo-600 p-8 text-white flex justify-between items-center">
                <h3 className="text-xl font-black">{isEditingGoal ? 'Chỉnh sửa mục tiêu' : 'Mục tiêu tài chính mới'}</h3>
                <button onClick={() => setShowGoalModal(false)} className="text-3xl font-light hover:rotate-90 transition-transform">&times;</button>
              </div>
              <form onSubmit={handleSaveGoal} className="p-10 space-y-8">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Tên mục tiêu</label>
                  <input type="text" required value={goalForm.title} onChange={(e) => setGoalForm(p => ({ ...p, title: e.target.value }))} className="w-full bg-gray-50 dark:bg-gray-800 p-5 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-indigo-500 dark:text-white" placeholder="Mua nhà, Xe máy, Du lịch..." />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Số tiền mục tiêu</label>
                    <input type="number" required value={goalForm.targetAmount || ''} onChange={(e) => setGoalForm(p => ({ ...p, targetAmount: Number(e.target.value) }))} className="w-full bg-gray-50 dark:bg-gray-800 p-5 rounded-2xl font-bold outline-none dark:text-white" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Đã có hiện tại</label>
                    <input type="number" required value={goalForm.currentAmount || ''} onChange={(e) => setGoalForm(p => ({ ...p, currentAmount: Number(e.target.value) }))} className="w-full bg-gray-50 dark:bg-gray-800 p-5 rounded-2xl font-bold outline-none dark:text-white" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Hạn định</label>
                  <input type="date" required value={goalForm.deadline} onChange={(e) => setGoalForm(p => ({ ...p, deadline: e.target.value }))} className="w-full bg-gray-50 dark:bg-gray-800 p-5 rounded-2xl font-bold outline-none dark:text-white" />
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white py-5 rounded-3xl font-black shadow-2xl transition-all active:scale-95">
                  Lưu mục tiêu
                </button>
              </form>
            </div>
          </div>
        )}

        {showDeleteConfirmModal && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-xl flex items-center justify-center z-[200] p-6 animate-fade-in">
            <div className="bg-white dark:bg-gray-900 w-full max-w-sm rounded-[40px] shadow-2xl overflow-hidden animate-scale-up border border-gray-100 dark:border-gray-800 transition-colors">
              <div className="p-10 text-center">
                <div className="bg-red-50 dark:bg-red-900/20 text-red-500 dark:text-red-400 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-gray-800 dark:text-white mb-3">Xác nhận xóa?</h3>
                <p className="text-gray-400 dark:text-gray-500 font-medium mb-10 leading-relaxed px-4 text-sm uppercase tracking-tighter">Dữ liệu sau khi xóa sẽ không thể phục hồi.</p>
                <div className="flex space-x-4">
                  <button onClick={() => { setShowDeleteConfirmModal(false); setItemToDelete(null); }} className="flex-1 py-5 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 font-black rounded-3xl transition-all hover:bg-gray-200 dark:hover:bg-gray-700">Không</button>
                  <button onClick={confirmDelete} className="flex-1 py-5 bg-red-600 text-white font-black rounded-3xl shadow-xl shadow-red-100 dark:shadow-none transition-all hover:bg-red-700 active:scale-95">Xóa ngay</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scale-up { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes slide-up { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-scale-up { animation: scale-up 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        .animate-slide-up { animation: slide-up 0.4s ease-out; }
      `}</style>
    </div>
  );
};

export default App;
