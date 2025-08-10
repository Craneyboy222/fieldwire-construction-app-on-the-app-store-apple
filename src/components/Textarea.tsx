import React from 'react';

type TextareaProps = {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  rows?: number;
};

const Textarea: React.FC<TextareaProps> = ({ label, value, onChange, rows = 4 }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700" htmlFor={label}>{label}</label>
      <textarea
        id={label}
        value={value}
        onChange={onChange}
        rows={rows}
        className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
      />
    </div>
  );
};

export default Textarea;