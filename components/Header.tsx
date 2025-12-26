
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-blue-600 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-2 mb-2 md:mb-0">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 01-1.022.547l-2.387.477a6 6 0 00-3.86 3.86l-.477 2.387a2 2 0 01-1.569 1.569 2 2 0 01-1.569-1.569l-.477-2.387a6 6 0 00-3.86-3.86l-2.387-.477a2 2 0 01-1.569-1.569 2 2 0 011.569-1.569l2.387-.477a6 6 0 003.86-3.86l.477-2.387a2 2 0 011.569-1.569 2 2 0 011.569 1.569l.477 2.387a6 6 0 003.86 3.86l2.387.477a2 2 0 011.569 1.569z" />
          </svg>
          <h1 className="text-2xl font-bold tracking-tight">FarmaBH</h1>
        </div>
        <div className="text-sm font-medium bg-blue-700 px-3 py-1 rounded-full">
          Belo Horizonte - MG
        </div>
      </div>
    </header>
  );
};

export default Header;
