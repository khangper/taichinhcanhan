
import React from 'react';
import { DashboardStats } from './types';
import { FORMAT_CURRENCY } from './constants';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

interface DashboardPageProps {
  stats: DashboardStats;
  chartData: any[];
  pieData: any[];
}

const DashboardPage: React.FC<DashboardPageProps> = ({ stats, chartData, pieData }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors">
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Tổng thu nhập</p>
          <p className="text-2xl font-black text-green-600 dark:text-green-400">{FORMAT_CURRENCY(stats.totalIncome)}</p>
        </div>
        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors">
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Tổng chi tiêu</p>
          <p className="text-2xl font-black text-red-600 dark:text-red-400">{FORMAT_CURRENCY(stats.totalExpense)}</p>
          {stats.totalExpense > stats.totalIncome && (
            <span className="text-[10px] font-bold bg-red-50 dark:bg-red-900/30 text-red-500 dark:text-red-400 px-2 py-1 rounded mt-2 inline-block">Vượt mức thu nhập!</span>
          )}
        </div>
        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors">
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">Tiết kiệm</p>
          <p className="text-2xl font-black text-blue-600 dark:text-blue-400">{FORMAT_CURRENCY(stats.balance)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6">Dòng tiền hàng tháng</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                <Legend iconType="circle" />
                <Bar dataKey="Thu" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Chi" fill="#f87171" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6">Chi tiêu theo danh mục</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{borderRadius: '12px', border: 'none'}} />
                <Legend layout="vertical" align="right" verticalAlign="middle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(DashboardPage);
