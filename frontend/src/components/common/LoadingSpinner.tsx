import React from 'react';

export const LoadingSpinner: React.FC<{ message?: string; className?: string }> = ({
  message = 'Loading...',
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center p-8 space-y-4 ${className}`}>
      <div className="w-12 h-12 border-4 border-sky-200 border-t-sky-700 rounded-full animate-spin"></div>
      {message && <p className="text-lg font-medium text-slate-600">{message}</p>}
    </div>
  );
};
