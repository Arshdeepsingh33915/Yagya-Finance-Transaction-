
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 md:px-8 py-4">
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          <span className="text-emerald-400">Yayga</span> Finance Tracker
        </h1>
      </div>
    </header>
  );
};
