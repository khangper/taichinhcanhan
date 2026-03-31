
import React from 'react';
import { FinancialGoal } from './types';
import { FORMAT_CURRENCY, ICONS } from './constants';

interface GoalsPageProps {
  goals: FinancialGoal[];
  onEdit: (goal: FinancialGoal) => void;
  onDragStart: (e: React.DragEvent, id: string) => void;
  onDragEnd: () => void;
  isDragging: boolean;
  draggedGoalId: string | null;
  onDropOnTrash: (e: React.DragEvent) => void;
}

const GoalsPage: React.FC<GoalsPageProps> = ({ 
  goals, onEdit, onDragStart, onDragEnd, isDragging, draggedGoalId, onDropOnTrash 
}) => {
  return (
    <div className="animate-fade-in relative min-h-[400px]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {goals.length === 0 ? (
          <div className="col-span-full py-24 bg-white dark:bg-gray-900 rounded-3xl border border-dashed border-gray-300 dark:border-gray-700 text-center flex flex-col items-center transition-colors">
            <ICONS.Goals />
            <h3 className="text-lg font-bold text-gray-400 dark:text-gray-500 mt-4">Chưa có mục tiêu nào...</h3>
          </div>
        ) : (
          goals.map((goal) => {
            const progress = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
            return (
              <div 
                key={goal.id} 
                draggable
                onDragStart={(e) => onDragStart(e, goal.id)}
                onDragEnd={onDragEnd}
                className={`bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col h-full cursor-grab active:cursor-grabbing transition-all hover:shadow-xl dark:hover:shadow-black/20 hover:-translate-y-1 ${
                  isDragging && draggedGoalId === goal.id ? 'opacity-30 scale-95' : ''
                }`}
              >
                <div className="flex justify-between items-start mb-6">
                  <h4 className="text-lg font-black text-gray-800 dark:text-white leading-tight">{goal.title}</h4>
                  <button onClick={() => onEdit(goal)} className="text-gray-300 hover:text-blue-600 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                  </button>
                </div>
                
                <div className="mb-6">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-2">
                    <span className="text-blue-600 dark:text-blue-400">{progress}% Hoàn thành</span>
                    <span className="text-gray-400 dark:text-gray-500">Hạn: {goal.deadline}</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-blue-600 h-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mt-auto">
                  <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl border border-gray-100 dark:border-gray-700 transition-colors">
                    <p className="text-[9px] text-gray-400 dark:text-gray-500 uppercase font-black tracking-widest mb-1">Đã có</p>
                    <p className="font-black text-gray-800 dark:text-gray-200 text-xs truncate">{FORMAT_CURRENCY(goal.currentAmount)}</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl border border-gray-100 dark:border-gray-700 transition-colors">
                    <p className="text-[9px] text-gray-400 dark:text-gray-500 uppercase font-black tracking-widest mb-1">Mục tiêu</p>
                    <p className="font-black text-gray-800 dark:text-gray-200 text-xs truncate">{FORMAT_CURRENCY(goal.targetAmount)}</p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {isDragging && (
        <div 
          onDragOver={(e) => e.preventDefault()}
          onDrop={onDropOnTrash}
          className="fixed bottom-12 right-12 w-28 h-28 bg-red-100 border-2 border-dashed border-red-500 rounded-full flex flex-col items-center justify-center text-red-600 animate-bounce z-[100] shadow-2xl backdrop-blur-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          <span className="text-[10px] font-black uppercase mt-2">Thả để xóa</span>
        </div>
      )}
    </div>
  );
};

export default React.memo(GoalsPage);
