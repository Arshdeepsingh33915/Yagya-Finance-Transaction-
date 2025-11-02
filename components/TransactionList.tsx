
import React from 'react';
import type { Transaction } from '../types';
import { TransactionType } from '../types';
import { ArrowUpIcon } from './icons/ArrowUpIcon';
import { ArrowDownIcon } from './icons/ArrowDownIcon';

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
}

const TransactionItem: React.FC<{ transaction: Transaction, onDelete: (id: string) => void }> = ({ transaction, onDelete }) => {
  const isIncome = transaction.type === TransactionType.INCOME;
  const amountColor = isIncome ? 'text-emerald-400' : 'text-red-400';
  const sign = isIncome ? '+' : '-';
  const Icon = isIncome ? ArrowUpIcon : ArrowDownIcon;
  const iconBg = isIncome ? 'bg-emerald-500/20' : 'bg-red-500/20';

  return (
    <li className="flex items-center justify-between p-4 bg-gray-800 rounded-lg hover:bg-gray-700/50 transition-colors duration-200 group">
        <div className="flex items-center space-x-4">
            <div className={`p-2 rounded-full ${iconBg}`}>
                <Icon className={`w-5 h-5 ${isIncome ? 'text-emerald-400' : 'text-red-400'}`} />
            </div>
            <div className="flex-1">
                <p className="font-semibold text-white">{transaction.description}</p>
                <p className="text-sm text-gray-400">{transaction.category} &bull; {new Date(transaction.date).toLocaleDateString()}</p>
            </div>
        </div>
        <div className="flex items-center space-x-4">
          <p className={`text-lg font-bold ${amountColor} text-right`}>
            {sign}₹{transaction.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <button 
            onClick={() => onDelete(transaction.id)} 
            className="text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Delete transaction"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
    </li>
  );
};


export const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDeleteTransaction }) => {
  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg h-full">
      <h2 className="text-xl font-bold text-white mb-4">Recent Transactions</h2>
      {transactions.length > 0 ? (
        <ul className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
          {transactions.map(t => <TransactionItem key={t.id} transaction={t} onDelete={onDeleteTransaction} />)}
        </ul>
      ) : (
        <div className="text-center py-10">
          <p className="text-gray-400">No transactions yet.</p>
        </div>
      )}
    </div>
  );
};
