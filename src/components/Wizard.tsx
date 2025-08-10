import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: { title: string; component: React.ReactNode }[];
}

const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const stepStatuses = steps.map((_, index) => {
    if (index < currentStep) return 'complete';
    if (index === currentStep) return 'current';
    return 'upcoming';
  });

  return (
    <div>
      <Stepper
        steps={steps.map((step, index) => ({
          title: step.title,
          status: stepStatuses[index] as 'complete' | 'current' | 'upcoming',
        }))}
      />
      <div className="mt-8">
        {steps[currentStep].component}
        <div className="mt-4 flex justify-between">
          <button
            className="bg-gray-500 text-white py-2 px-4 rounded"
            onClick={prevStep}
            disabled={currentStep === 0}
          >
            Previous
          </button>
          <button
            className="bg-indigo-600 text-white py-2 px-4 rounded"
            onClick={nextStep}
            disabled={currentStep === steps.length - 1}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Wizard;
