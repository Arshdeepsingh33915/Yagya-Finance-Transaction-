
import React from 'react';
import { ArrowUpIcon } from './icons/ArrowUpIcon';
import { ArrowDownIcon } from './icons/ArrowDownIcon';

interface SummaryProps {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

const SummaryCard: React.FC<{ title: string; amount: number; icon: React.ReactNode; colorClass: string; }> = ({ title, amount, icon, colorClass }) => {
    return (
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg flex items-center space-x-4">
            <div className={`p-3 rounded-full ${colorClass}`}>
                {icon}
            </div>
            <div>
                <p className="text-gray-400 text-sm">{title}</p>
                <p className="text-2xl font-bold text-white">
                    ₹{amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
            </div>
        </div>
    );
};


export const Summary: React.FC<SummaryProps> = ({ totalIncome, totalExpense, balance }) => {
  const balanceColor = balance >= 0 ? 'text-emerald-400' : 'text-red-400';

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <SummaryCard title="Total Income" amount={totalIncome} icon={<ArrowUpIcon />} colorClass="bg-emerald-500/20" />
      <SummaryCard title="Total Expense" amount={totalExpense} icon={<ArrowDownIcon />} colorClass="bg-red-500/20" />
      
      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
          <p className="text-gray-400 text-sm">Balance</p>
          <p className={`text-3xl font-bold ${balanceColor}`}>
              ₹{balance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
      </div>
    </div>
  );
};
