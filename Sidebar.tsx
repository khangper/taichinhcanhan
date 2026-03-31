import React from 'react';
import { View } from './types';
import { ICONS, FORMAT_CURRENCY } from './constants';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
  balance: number;
  realBalance: number;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  onExportData: () => void;
  onImportData: (file: File) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  currentView, 
  setView, 
  balance, 
  realBalance, 
  theme,
  setTheme,
  onExportData, 
  onImportData 
}) => {
  const menuItems: { id: View; label: string; icon: any }[] = [
    { id: 'dashboard', label: 'Tổng quan', icon: ICONS.Dashboard },
    { id: 'transactions', label: 'Giao dịch', icon: ICONS.Transactions },
    { id: 'goals', label: 'Mục tiêu', icon: ICONS.Goals },
    { id: 'ai-advisor', label: 'Trợ lý AI', icon: ICONS.AI },
    { id: 'debt', label: 'Công nợ', icon: ICONS.Debt },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 shadow-sm z-10 flex flex-col h-screen sticky top-0 transition-colors duration-300">
      <div className="p-8 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600 flex items-center">
          <span className="bg-blue-600 text-white p-1 rounded mr-2">KD</span>
          <span className="dark:text-white">ví</span>
        </h1>
        <button 
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all"
        >
          {theme === 'light' ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          )}
        </button>
      </div>
      <nav className="flex-1 mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center space-x-3 px-6 py-4 transition-all duration-200 ${
                currentView === item.id 
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-r-4 border-blue-600 font-semibold' 
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-gray-700 dark:hover:text-gray-200'
              }`}
            >
              <Icon />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="p-6 space-y-4">
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-5 border border-gray-100 dark:border-gray-800 transition-colors">
          <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase font-black tracking-widest mb-1">Số dư hiện tại</p>
          <p className={`text-xl font-black ${balance >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {FORMAT_CURRENCY(balance)}
          </p>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-5 border border-gray-100 dark:border-gray-800 transition-colors">
          <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase font-black tracking-widest mb-1">Giá trị thực tế</p>
          <p className={`text-xl font-black ${realBalance >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {FORMAT_CURRENCY(realBalance)}
          </p>
        </div>
      </div>
      <div className="p-6 mt-auto">
        <button
          onClick={onExportData}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-2xl font-black shadow-xl shadow-blue-100 dark:shadow-none transition-all"
        >
          Xuất dữ liệu
        </button>
        <label className="
          mt-4
          flex flex-col items-center justify-center
          w-full h-32
          border-2 border-dashed border-blue-400 dark:border-blue-900
          rounded-2xl
          cursor-pointer
          bg-blue-50 dark:bg-blue-900/10
          transition-all
          hover:bg-blue-100 dark:hover:bg-blue-900/20
          hover:border-blue-600 dark:hover:border-blue-700
        ">
          <span className="text-3xl">📁</span>
          <span className="mt-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
            Import JSON
          </span>
          <input
            type="file"
            accept=".json"
            onChange={(e) => e.target.files && onImportData(e.target.files[0])}
            className="hidden"
          />
        </label>
      </div>
    </aside>
  );
};

export default React.memo(Sidebar);
