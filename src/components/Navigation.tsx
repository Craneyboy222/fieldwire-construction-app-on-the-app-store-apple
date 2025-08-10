import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="bg-gray-700 text-white">
      <ul className="flex space-x-4 p-4">
        <li><NavLink to="/" activeClassName="text-blue-500">Dashboard</NavLink></li>
        <li><NavLink to="/projects" activeClassName="text-blue-500">Projects</NavLink></li>
        <li><NavLink to="/tasks" activeClassName="text-blue-500">Tasks</NavLink></li>
        <li><NavLink to="/reports" activeClassName="text-blue-500">Reports</NavLink></li>
      </ul>
    </nav>
  );
};

export default Navigation;