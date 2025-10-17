import React from 'react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">
          Task Manager Dashboard
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Manage your tasks and view audit logs
        </p>
      </div>
    </header>
  );
};

export default Header;