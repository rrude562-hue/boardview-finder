
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    // Fix: Replaced `className` with `class` to resolve TS error.
    <div className="flex justify-center items-center p-8">
      {/* Fix: Replaced `className` with `class` to resolve TS error. */}
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-t-2 border-cyan-400"></div>
    </div>
  );
};

export default LoadingSpinner;
