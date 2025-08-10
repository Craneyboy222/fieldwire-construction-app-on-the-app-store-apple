import React from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';

interface MenuItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
}

interface MenuProps {
  items: MenuItem[];
  className?: string;
}

const Menu: React.FC<MenuProps> = ({ items, className }) => {
  return (
    <nav className={classNames('menu', className)} aria-label="Main Navigation">
      <ul className="space-y-2">
        {items.map(item => (
          <li key={item.path} className="flex items-center">
            <Link
              to={item.path}
              className="flex items-center p-2 text-gray-900 rounded hover:bg-gray-100"
            >
              {item.icon && <span className="mr-2">{item.icon}</span>}
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;