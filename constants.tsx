
import React from 'react';

export const CATEGORIES = {
  INCOME: ['Lương', 'Thưởng', 'Đầu tư', 'Kinh doanh', 'Khác'],
  EXPENSE: ['Ăn uống', 'Di chuyển', 'Nhà ở', 'Sinh hoạt', 'Giải trí', 'Y tế', 'Giáo dục', 'Đầu tư an toàn', 'Mua sắm', 'Khác']
};

export const FORMAT_CURRENCY = (amount: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
};

export const ICONS = {
  Dashboard: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
      <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
      <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
    </svg>
  ),
  Transactions: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
      <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
      <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
    </svg>
  ),
  Goals: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M3 6a3 3 0 013-3h10a1 1 0 01.8 1.6L14.25 8l2.55 3.4A1 1 0 0116 13H6a1 1 0 00-1 1v3a1 1 0 11-2 0V6z" clipRule="evenodd" />
    </svg>
  ),
  AI: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
      <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM6 8a2 2 0 11-4 0 2 2 0 014 0zM11 18a4.993 4.993 0 003.945-1.9c.18-.245.43-.381.72-.381 1.309 0 2.335-1.033 2.335-2.335 0-1.302-1.026-2.335-2.335-2.335-.29 0-.54-.136-.72-.381A4.994 4.994 0 0011 8.857a4.994 4.994 0 00-3.945 1.79c-.18.245-.43.381-.72.381-1.309 0-2.335 1.033-2.335 2.335 0 1.302 1.026 2.335 2.335 2.335.29 0 .54.136.72.381A4.993 4.993 0 0011 18z" />
    </svg>
  ),
    Debt: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
      <path d="M7 17a5 5 0 010-10h3v2H7a3 3 0 000 6h3v2H7zm7-10a5 5 0 010 10h-3v-2h3a3 3 0 000-6h-3V7h3z" />
    </svg>
  )
};
