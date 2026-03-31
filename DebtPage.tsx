import React, { useState } from 'react';
import { Debt } from './types'; // Đảm bảo rằng bạn đã định nghĩa `Debt` trong `types.ts`
import { FORMAT_CURRENCY } from './constants';

interface DebtPageProps {
  debtsOwed: Debt[]; // Công nợ bạn đang nợ
  debtsOwedByOthers: Debt[]; // Công nợ người khác đang nợ bạn
  onEdit: (debt: Debt, isOwedByYou: boolean) => void;
  onDelete: (index: number, isOwedByYou: boolean) => void;
  onAddDebt: (isOwedByYou: boolean, name: string, amount: number) => void; // Hàm thêm công nợ
}

const DebtPage: React.FC<DebtPageProps> = ({ debtsOwed, debtsOwedByOthers, onEdit, onDelete, onAddDebt }) => {
  // State to manage modal visibility and form data
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newDebtName, setNewDebtName] = useState('');
  const [newDebtAmount, setNewDebtAmount] = useState<number>(0);
  const [isOwedByYou, setIsOwedByYou] = useState<boolean>(true); // Default to "you owe"

  const handleAddDebt = () => {
    if (newDebtName && !isNaN(newDebtAmount)) {
      onAddDebt(isOwedByYou, newDebtName, newDebtAmount); // Call the function passed down to add debt
      setIsModalOpen(false); // Close the modal after adding debt
    }
  };

  return (
    <div className="space-y-8">
      <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6">Công nợ</h3>

      {/* Bảng công nợ bạn đang nợ */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors">
        <h4 className="text-md font-bold text-gray-800 dark:text-gray-200 mb-4">Bạn đang nợ</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800/50 text-gray-400 dark:text-gray-500 uppercase text-[10px] font-black tracking-widest transition-colors">
                <th className="px-8 py-5">Tên người nợ</th>
                <th className="px-8 py-5">Số tiền</th>
                <th className="px-8 py-5 text-center">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {debtsOwed.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-8 py-20 text-center text-gray-400 font-medium italic">
                    Chưa có công nợ...
                  </td>
                </tr>
              ) : (
                debtsOwed.map((debt, index) => (
                  <tr key={index} className="hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors">
                    <td className="px-8 py-5 text-sm text-gray-500 dark:text-gray-400 font-medium">{debt.name}</td>
                    <td className="px-8 py-5 text-sm text-gray-800 dark:text-gray-200">{FORMAT_CURRENCY(debt.amount)}</td>
                    <td className="px-8 py-5 text-center">
                      <div className="flex justify-center space-x-3">
                        <button onClick={() => onEdit(debt, true)} className="text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                          </svg>
                        </button>
                        <button onClick={() => onDelete(index, true)} className="text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400 transition-colors">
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

      {/* Bảng công nợ người khác đang nợ bạn */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors">
        <h4 className="text-md font-bold text-gray-800 dark:text-gray-200 mb-4">Người khác đang nợ bạn</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800/50 text-gray-400 dark:text-gray-500 uppercase text-[10px] font-black tracking-widest transition-colors">
                <th className="px-8 py-5">Tên người nợ</th>
                <th className="px-8 py-5">Số tiền</th>
                <th className="px-8 py-5 text-center">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {debtsOwedByOthers.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-8 py-20 text-center text-gray-400 font-medium italic">
                    Chưa có ai nợ bạn...
                  </td>
                </tr>
              ) : (
                debtsOwedByOthers.map((debt, index) => (
                  <tr key={index} className="hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors">
                    <td className="px-8 py-5 text-sm text-gray-500 dark:text-gray-400 font-medium">{debt.name}</td>
                    <td className="px-8 py-5 text-sm text-gray-800 dark:text-gray-200">{FORMAT_CURRENCY(debt.amount)}</td>
                    <td className="px-8 py-5 text-center">
                      <div className="flex justify-center space-x-3">
                        <button onClick={() => onEdit(debt, false)} className="text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                          </svg>
                        </button>
                        <button onClick={() => onDelete(index, false)} className="text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400 transition-colors">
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

      {/* Thêm công nợ */}
      <button
        onClick={() => setIsModalOpen(true)} // Mở modal để thêm công nợ
        className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl font-bold shadow-xl transition-all hover:bg-blue-700"
      >
        Thêm công nợ
      </button>

      {/* Modal thêm công nợ */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-[100]">
          <div className="bg-white dark:bg-gray-900 p-8 rounded-[40px] shadow-2xl w-full max-w-md border border-gray-100 dark:border-gray-800 transition-colors">
            <h3 className="text-2xl font-black text-gray-800 dark:text-white mb-6">Thêm công nợ</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Tên người nợ hoặc bạn nợ</label>
                <input
                  type="text"
                  value={newDebtName}
                  onChange={(e) => setNewDebtName(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-gray-800 p-4 border border-transparent focus:border-blue-500 rounded-2xl outline-none transition-colors dark:text-white"
                  placeholder="Nhập tên"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Số tiền công nợ</label>
                <input
                  type="number"
                  value={newDebtAmount}
                  onChange={(e) => setNewDebtAmount(parseFloat(e.target.value))}
                  className="w-full bg-gray-50 dark:bg-gray-800 p-4 border border-transparent focus:border-blue-500 rounded-2xl outline-none transition-colors dark:text-white"
                  placeholder="Nhập số tiền"
                />
              </div>

              {/* Debt Type Selection */}
              <div>
                <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Công nợ loại</label>
                <div className="flex bg-gray-100 dark:bg-gray-800 p-1.5 rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setIsOwedByYou(true)}
                    className={`w-full py-3 rounded-xl font-black text-[10px] uppercase transition-all ${isOwedByYou ? 'bg-white dark:bg-gray-700 text-red-600 dark:text-red-400 shadow-sm' : 'text-gray-400 dark:text-gray-500'}`}
                  >
                    Bạn nợ
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOwedByYou(false)}
                    className={`w-full py-3 rounded-xl font-black text-[10px] uppercase transition-all ${!isOwedByYou ? 'bg-white dark:bg-gray-700 text-green-600 dark:text-green-400 shadow-sm' : 'text-gray-400 dark:text-gray-500'}`}
                  >
                    Người khác nợ bạn
                  </button>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="bg-gray-500 text-white py-2 px-4 rounded-lg"
                >
                  Hủy
                </button>
                <button
                  onClick={handleAddDebt}
                  className="bg-blue-600 text-white py-2 px-4 rounded-lg"
                >
                  Lưu công nợ
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DebtPage;
