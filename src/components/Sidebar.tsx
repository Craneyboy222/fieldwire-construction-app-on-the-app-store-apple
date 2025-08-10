import React from 'react';
import Navigation from './Navigation';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-900 text-white">
      <Navigation />
    </aside>
  );
};

export default Sidebar;