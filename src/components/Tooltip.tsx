import React from 'react';
import classNames from 'classnames';

interface TooltipProps {
  content: string;
  direction?: 'top' | 'right' | 'bottom' | 'left';
  className?: string;
}

const Tooltip: React.FC<TooltipProps> = ({ content, direction = 'top', className, children }) => {
  return (
    <div className={classNames('relative flex items-center', className)}>
      {children}
      <div className={classNames('absolute z-10 p-2 text-sm bg-gray-700 text-white rounded shadow-lg opacity-0 transition-opacity duration-300',
        {
          'bottom-full mb-2': direction === 'top',
          'left-full ml-2': direction === 'right',
          'top-full mt-2': direction === 'bottom',
          'right-full mr-2': direction === 'left'
        })}
        role="tooltip"
      >
        {content}
      </div>
    </div>
  );
};

export default Tooltip;