import React from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';
import { ChartData, ChartOptions } from 'chart.js';
import { useTheme } from 'tailwindcss-react-native';

interface AreaChartProps {
  data: ChartData<'line'>;
  options?: ChartOptions<'line'>;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, options }) => {
  const theme = useTheme();

  const defaultOptions: ChartOptions<'line'> = {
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
          label: (context) => `${context.dataset.label || ''}: ${context.raw}`
        }
      }
    },
    elements: {
      line: {
        fill: true
      }
    },
    ...options
  };

  return (
    <div role="img" aria-label="Area chart displaying data">
      <Line data={data} options={defaultOptions} />
    </div>
  );
};

export default AreaChart;