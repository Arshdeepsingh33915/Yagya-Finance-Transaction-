
import React, { useState, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { Summary } from './components/Summary';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { ExpenseChart } from './components/ExpenseChart';
import { IncomeExpenseChart } from './components/IncomeExpenseChart';
import type { Transaction } from './types';
import { TransactionType } from './types';

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const addTransaction = useCallback((transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: new Date().getTime().toString(),
    };
    setTransactions(prevTransactions => [newTransaction, ...prevTransactions]);
  }, []);
  
  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prevTransactions => prevTransactions.filter(t => t.id !== id));
  }, []);


  const { totalIncome, totalExpense, balance } = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === TransactionType.INCOME)
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
      .filter((t) => t.type === TransactionType.EXPENSE)
      .reduce((sum, t) => sum + t.amount, 0);

    return { totalIncome: income, totalExpense: expense, balance: income - expense };
  }, [transactions]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <Summary totalIncome={totalIncome} totalExpense={totalExpense} balance={balance} />
        
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <TransactionForm onAddTransaction={addTransaction} />
          </div>
          <div className="lg:col-span-2">
            <TransactionList transactions={transactions} onDeleteTransaction={deleteTransaction} />
          </div>
        </div>

        {transactions.filter(t => t.type === TransactionType.EXPENSE).length > 0 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
              <h2 className="text-xl font-bold text-white mb-4">Expense Breakdown</h2>
              <ExpenseChart transactions={transactions} />
            </div>
            <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
              <h2 className="text-xl font-bold text-white mb-4">Income vs Expense</h2>
              <IncomeExpenseChart income={totalIncome} expense={totalExpense} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
