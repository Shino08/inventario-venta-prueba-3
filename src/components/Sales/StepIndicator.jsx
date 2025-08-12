import React from 'react';

export const StepIndicator = ({ steps, currentStep }) => {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-center mb-4">
        <div className="flex items-center space-x-4">
          {steps.map((step, index) => (
            <React.Fragment key={step.number}>
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${
                  step.number <= currentStep
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-600 text-gray-400'
                }`}
              >
                {step.number}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-16 h-1 ${
                    step.number < currentStep ? 'bg-blue-600' : 'bg-gray-600'
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="flex justify-center space-x-16 text-sm text-gray-400">
        {steps.map(step => (
          <span
            key={step.number}
            className={step.number === currentStep ? 'text-blue-400 font-semibold' : ''}
          >
            {step.label}
          </span>
        ))}
      </div>
    </div>
  );
};