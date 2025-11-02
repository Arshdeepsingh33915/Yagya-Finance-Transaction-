
import React, { useState, useEffect, useCallback } from 'react';
import type { Transaction } from '../types';
import { TransactionType } from '../types';
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../constants';
import { suggestCategory } from '../services/geminiService';
import { useDebounce } from '../hooks/useDebounce';
import { PlusIcon } from './icons/PlusIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface TransactionFormProps {
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
}

export const TransactionForm: React.FC<TransactionFormProps> = ({ onAddTransaction }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [isSuggesting, setIsSuggesting] = useState(false);

  const debouncedDescription = useDebounce(description, 500);

  const handleSuggestCategory = useCallback(async (text: string) => {
    if (text.length < 5) return;
    
    setIsSuggesting(true);
    try {
      const categories = type === TransactionType.EXPENSE ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
      const suggested = await suggestCategory(text, categories);
      if (suggested && categories.includes(suggested)) {
        setCategory(suggested);
      }
    } catch (error) {
      console.error('Failed to suggest category:', error);
    } finally {
      setIsSuggesting(false);
    }
  }, [type]);

  useEffect(() => {
    if(debouncedDescription) {
        handleSuggestCategory(debouncedDescription);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedDescription, handleSuggestCategory]);
  

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount) {
      alert('Please fill in all fields.');
      return;
    }

    onAddTransaction({
      description,
      amount: parseFloat(amount),
      date,
      type,
      category,
    });

    setDescription('');
    setAmount('');
    setDate(new Date().toISOString().split('T')[0]);
  };

  const categories = type === TransactionType.EXPENSE ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  useEffect(() => {
    setCategory(categories[0]);
  }, [type, categories]);

  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
      <h2 className="text-xl font-bold text-white mb-4">Add Transaction</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-300">Description</label>
          <div className="relative mt-1">
            <input
              type="text"
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-gray-700 border-gray-600 rounded-md shadow-sm text-white focus:ring-emerald-500 focus:border-emerald-500"
              placeholder="e.g., Coffee with friends"
            />
            {isSuggesting && <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <SparklesIcon className="animate-pulse text-emerald-400" />
            </div>}
          </div>
        </div>
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-300">Amount</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-1 w-full bg-gray-700 border-gray-600 rounded-md shadow-sm text-white focus:ring-emerald-500 focus:border-emerald-500"
            placeholder="0.00"
            step="0.01"
          />
        </div>
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-300">Date</label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1 w-full bg-gray-700 border-gray-600 rounded-md shadow-sm text-white focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>
        <div className="flex space-x-4">
          <div className="flex items-center">
            <input
              id="expense"
              name="type"
              type="radio"
              checked={type === TransactionType.EXPENSE}
              onChange={() => setType(TransactionType.EXPENSE)}
              className="h-4 w-4 text-emerald-600 border-gray-500 focus:ring-emerald-500"
            />
            <label htmlFor="expense" className="ml-2 block text-sm text-gray-300">Expense</label>
          </div>
          <div className="flex items-center">
            <input
              id="income"
              name="type"
              type="radio"
              checked={type === TransactionType.INCOME}
              onChange={() => setType(TransactionType.INCOME)}
              className="h-4 w-4 text-emerald-600 border-gray-500 focus:ring-emerald-500"
            />
            <label htmlFor="income" className="ml-2 block text-sm text-gray-300">Income</label>
          </div>
        </div>
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-300">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 w-full bg-gray-700 border-gray-600 rounded-md shadow-sm text-white focus:ring-emerald-500 focus:border-emerald-500"
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        <button type="submit" className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-emerald-500 transition-colors">
          <PlusIcon /> Add Transaction
        </button>
      </form>
    </div>
  );
};
