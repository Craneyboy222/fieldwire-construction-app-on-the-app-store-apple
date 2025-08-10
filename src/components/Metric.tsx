import React from 'react';

interface MetricProps {
  label: string;
  value: string | number;
  delta?: string;
}

const Metric: React.FC<MetricProps> = ({ label, value, delta }) => {
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h5 className="text-gray-500 text-sm font-medium">{label}</h5>
      <div className="flex items-baseline">
        <p className="text-2xl font-bold text-gray-900 mr-2">{value}</p>
        {delta && <span className={`text-sm ${delta.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{delta}</span>}
      </div>
    </div>
  );
};

export default Metric;
