import React from 'react';

interface SortProps {
  options: string[];
  selectedOption: string;
  onSortChange: (option: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, selectedOption, onSortChange }) => {
  return (
    <select
      aria-label="Sort Options"
      className="border p-2 rounded"
      value={selectedOption}
      onChange={(e) => onSortChange(e.target.value)}
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

export default Sort;