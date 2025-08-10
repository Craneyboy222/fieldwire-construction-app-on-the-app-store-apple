import React, { useState, useRef, useEffect } from 'react';
import classNames from 'classnames';

interface DropdownProps {
  label: string;
  options: Array<{ label: string; value: string }>;
  onSelect: (value: string) => void;
  className?: string;
}

const Dropdown: React.FC<DropdownProps> = ({ label, options, onSelect, className }) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleDropdown = () => setIsOpen(!isOpen);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className={classNames('relative inline-block', className)} ref={dropdownRef}>
      <button
        onClick={toggleDropdown}
        className="bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded inline-flex items-center"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label={label}
      >
        {label}
      </button>
      {isOpen && (
        <ul className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
          {options.map(option => (
            <li
              key={option.value}
              className="cursor-pointer hover:bg-gray-100 px-4 py-2"
              onClick={() => {
                onSelect(option.value);
                setIsOpen(false);
              }}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;