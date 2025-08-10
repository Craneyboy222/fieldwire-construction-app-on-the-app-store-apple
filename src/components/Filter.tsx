import React from 'react';

interface FilterProps {
  options: string[];
  selectedOption: string;
  onFilterChange: (option: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, selectedOption, onFilterChange }) => {
  return (
    <select
      aria-label="Filter Options"
      className="border p-2 rounded"
      value={selectedOption}
      onChange={(e) => onFilterChange(e.target.value)}
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

export default Filter;