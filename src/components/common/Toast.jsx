import React from 'react';
import { CheckIcon } from './Icons';

export default function Toast({ message, visible }) {
  return (
    <div
      id="toast"
      className={`fixed bottom-6 right-6 z-50 transition-all duration-300 px-4 py-2.5 rounded-lg bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 text-xs font-mono flex items-center space-x-2 shadow-lg ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-16 opacity-0 pointer-events-none'
      }`}
      role="status"
      aria-live="polite"
    >
      <CheckIcon className="w-3.5 h-3.5" />
      <span>{message}</span>
    </div>
  );
}

