
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface IncomeExpenseChartProps {
  income: number;
  expense: number;
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-700 p-2 border border-gray-600 rounded-md shadow-lg">
        <p className="text-white">{`${payload[0].name} : ₹${payload[0].value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}</p>
      </div>
    );
  }
  return null;
};

export const IncomeExpenseChart: React.FC<IncomeExpenseChartProps> = ({ income, expense }) => {
  const data = [
    { name: 'Income', value: income, fill: '#10b981' },
    { name: 'Expense', value: expense, fill: '#ef4444' },
  ];

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
          <XAxis type="number" stroke="#9ca3af" />
          <YAxis type="category" dataKey="name" stroke="#9ca3af" width={60} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.1)' }}/>
          <Bar dataKey="value" barSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
