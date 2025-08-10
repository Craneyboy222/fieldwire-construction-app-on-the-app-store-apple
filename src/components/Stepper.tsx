import React from 'react';
import classNames from 'classnames';

interface Step {
  title: string;
  description?: string;
  status: 'complete' | 'current' | 'upcoming';
}

interface StepperProps {
  steps: Step[];
}

const Stepper: React.FC<StepperProps> = ({ steps }) => {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className={classNames(
              index !== steps.length - 1 ? 'pr-8 sm:pr-20' : '',
              'relative'
            )}
          >
            {step.status === 'complete' ? (
              <div className="group flex items-center">
                <span className="flex items-center justify-center h-10 w-10 bg-indigo-600 rounded-full">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </span>
                <span className="ml-4 text-sm font-medium text-gray-900">
                  {step.title}
                </span>
              </div>
            ) : step.status === 'current' ? (
              <div
                className="flex items-center"
                aria-current="step"
              >
                <span className="flex items-center justify-center h-10 w-10 border-2 border-indigo-600 rounded-full">
                  <span className="text-indigo-600">{index + 1}</span>
                </span>
                <span className="ml-4 text-sm font-medium text-indigo-600">
                  {step.title}
                </span>
              </div>
            ) : (
              <div className="group flex items-center">
                <span className="flex items-center justify-center h-10 w-10 border-2 border-gray-300 rounded-full">
                  <span className="text-gray-500">{index + 1}</span>
                </span>
                <span className="ml-4 text-sm font-medium text-gray-500">
                  {step.title}
                </span>
              </div>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;
