
import React from 'react';
import { Transaction, TransactionType } from './types';
import { FORMAT_CURRENCY } from './constants';

interface TransactionsPageProps {
  transactions: Transaction[];
  onEdit: (tx: Transaction) => void;
  onDelete: (id: string) => void;
}

const TransactionsPage: React.FC<TransactionsPageProps> = ({ transactions, onEdit, onDelete }) => {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden animate-fade-in transition-colors">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800/50 text-gray-400 dark:text-gray-500 uppercase text-[10px] font-black tracking-widest transition-colors">
              <th className="px-8 py-5">Ngày</th>
              <th className="px-8 py-5">Ghi chú</th>
              <th className="px-8 py-5">Danh mục</th>
              <th className="px-8 py-5 text-right">Số tiền</th>
              <th className="px-8 py-5 text-center">Hành động</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-8 py-20 text-center text-gray-400 font-medium italic">
                  Chưa có dữ liệu giao dịch...
                </td>
              </tr>
            ) : (
              transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors group">
                  <td className="px-8 py-5 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 font-medium">{tx.date}</td>
                  <td className="px-8 py-5 text-sm font-bold text-gray-800 dark:text-gray-200">{tx.note || '(Trống)'}</td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      tx.type === TransactionType.INCOME ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                    }`}>
                      {tx.category}
                    </span>
                  </td>
                  <td className={`px-8 py-5 text-sm font-black text-right ${
                    tx.type === TransactionType.INCOME ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {tx.type === TransactionType.INCOME ? '+' : '-'}{FORMAT_CURRENCY(tx.amount)}
                  </td>
                  <td className="px-8 py-5 text-center">
                    <div className="flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => onEdit(tx)} className="text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-2 hover:bg-white dark:hover:bg-gray-800 rounded-lg shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                        </svg>
                      </button>
                      <button onClick={() => onDelete(tx.id)} className="text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400 transition-colors p-2 hover:bg-white dark:hover:bg-gray-800 rounded-lg shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default React.memo(TransactionsPage);
