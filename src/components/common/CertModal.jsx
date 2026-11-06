import React, { useEffect } from 'react';
import { CloseIcon } from './Icons';

export default function CertModal({ cert, onClose }) {
  useEffect(() => {
    if (!cert) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [cert, onClose]);

  if (!cert) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Container */}
      <div className="fixed inset-0 z-10 flex items-center justify-center p-4">
        <div
          className="relative max-w-2xl w-full bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border rounded-xl overflow-hidden shadow-2xl transition-all duration-300 transform scale-100"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-20 p-2 rounded-full bg-neutral-900/70 text-white hover:bg-neutral-900 transition-colors"
            aria-label="Close modal"
          >
            <CloseIcon className="w-5 h-5" />
          </button>

          <div className="aspect-[4/3] w-full bg-neutral-900">
            <img
              src={cert.thumbnail}
              alt={cert.title}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="p-5 border-t border-paper-border dark:border-carbon-border bg-paper-card dark:bg-carbon-card">
            <div className="flex items-center justify-between text-xs font-mono text-neutral-500 mb-1">
              <span>{cert.issuer}</span>
              <span>Issued {cert.issuedYear}</span>
            </div>
            <h3 className="font-serif text-lg font-normal text-neutral-900 dark:text-neutral-100">
              {cert.title}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}

