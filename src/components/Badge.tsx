import React from 'react';
import classNames from 'classnames';

interface BadgeProps {
  text: string;
  variant?: 'info' | 'success' | 'warning' | 'error';
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ text, variant = 'info', className }) => {
  return (
    <span
      className={classNames(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        {
          'bg-blue-100 text-blue-800': variant === 'info',
          'bg-green-100 text-green-800': variant === 'success',
          'bg-yellow-100 text-yellow-800': variant === 'warning',
          'bg-red-100 text-red-800': variant === 'error'
        },
        className
      )}
      role="status"
      aria-label={text}
    >
      {text}
    </span>
  );
};

export default Badge;