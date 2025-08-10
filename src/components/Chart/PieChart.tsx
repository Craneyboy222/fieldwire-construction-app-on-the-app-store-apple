import React from 'react';
import { Pie } from 'react-chartjs-2';
import 'chart.js/auto';
import { ChartData, ChartOptions } from 'chart.js';
import { useTheme } from 'tailwindcss-react-native';

interface PieChartProps {
  data: ChartData<'pie'>;
  options?: ChartOptions<'pie'>;
}

const PieChart: React.FC<PieChartProps> = ({ data, options }) => {
  const theme = useTheme();

  const defaultOptions: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: theme.colors.gray[800]
        }
      },
      tooltip: {
        enabled: true,
        callbacks: {
          label: (context) => `${context.label}: ${context.parsed} (${context.raw})`
        }
      }
    },
    ...options
  };

  return (
    <div role="img" aria-label="Pie chart displaying data">
      <Pie data={data} options={defaultOptions} />
    </div>
  );
};

export default PieChart;