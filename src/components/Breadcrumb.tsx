import React from 'react';
import { Link } from 'react-router-dom';

interface BreadcrumbProps {
  items: Array<{ label: string; path: string }>;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap">
        {items.map((item, index) => (
          <li key={item.path} className="flex items-center">
            <Link to={item.path} className="text-blue-600 hover:underline">
              {item.label}
            </Link>
            {index < items.length - 1 && <span className="mx-2">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;