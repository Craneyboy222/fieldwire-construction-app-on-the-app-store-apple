import React from 'react';
import classNames from 'classnames';
import { XCircleIcon } from '@heroicons/react/solid';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  dismissible?: boolean;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, dismissible = false, onClose }) => {
  const alertClass = classNames('p-4 rounded-md', {
    'bg-green-100 text-green-800': type === 'success',
    'bg-red-100 text-red-800': type === 'error',
    'bg-yellow-100 text-yellow-800': type === 'warning',
    'bg-blue-100 text-blue-800': type === 'info',
  });

  return (
    <div className={alertClass} role="alert" aria-live="assertive">
      <div className="flex">
        <div className="flex-shrink-0">
          <XCircleIcon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="ml-3">
          <p className="text-sm">{message}</p>
        </div>
        {dismissible && onClose && (
          <div className="ml-auto pl-3">
            <button type="button" className="-mx-1.5 -my-1.5 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2" onClick={onClose} aria-label="Close">
              <span className="sr-only">Close</span>
              <XCircleIcon className="h-5 w-5 text-gray-400 hover:text-gray-500" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Alert;
