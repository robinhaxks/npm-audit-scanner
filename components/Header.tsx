
import React from 'react';
import { ShieldIcon } from './icons';

interface HeaderProps {
  onRunAnother?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onRunAnother }) => {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <ShieldIcon className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-secondary tracking-tight">
              NPM Vulnerability Checker
            </span>
          </div>
          {onRunAnother && (
            <button
              onClick={onRunAnother}
              className="bg-primary text-white font-semibold py-2 px-4 rounded-lg hover:bg-primary-hover transition-colors text-sm shadow-sm"
            >
              Run Another Audit
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
