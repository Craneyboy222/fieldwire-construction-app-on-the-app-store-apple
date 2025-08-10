import React from 'react';
import { BellIcon } from '@heroicons/react/outline';

interface NotificationProps {
  count: number;
  onClick: () => void;
}

const Notification: React.FC<NotificationProps> = ({ count, onClick }) => {
  return (
    <button className="relative" onClick={onClick} aria-label="Notifications">
      <BellIcon className="h-6 w-6 text-gray-500" aria-hidden="true" />
      {count > 0 && (
        <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">
          {count}
        </span>
      )}
    </button>
  );
};

export default Notification;
