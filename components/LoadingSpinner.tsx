
import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-white/70 backdrop-blur-sm flex flex-col items-center justify-center z-50">
      <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      <p className="mt-4 text-xl font-semibold text-gray-800">
        Scanning package for vulnerabilities...
      </p>
      <p className="mt-2 text-gray-500">
        This may take a few seconds depending on the package size.
      </p>
    </div>
  );
};
