import React, { useEffect, memo } from 'react';
import { createPortal } from 'react-dom';
import { CloseIcon } from './Icons';
import { useScrollLock } from '@/hooks/useScrollLock';

/**
 * Reusable accessible modal dialog shell with backdrop, keyboard dismiss,
 * and body scroll locking. Mounts through a portal to document.body to ensure
 * clean stacking context isolation from parent transforms.
 */
function Modal({
  isOpen,
  onClose,
  maxWidth = 'max-w-2xl',
  children,
  ariaLabel,
  showCloseButton = true,
  closeButtonClassName = 'absolute top-3 right-3 z-20 p-2 rounded-full bg-neutral-900/70 text-white hover:bg-neutral-900 transition-colors',
  containerClassName = '',
}) {
  useScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={ariaLabel}>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Center Container with scroll for larger dialogs */}
      <div className="fixed inset-0 z-10 overflow-y-auto flex items-center justify-center p-4 sm:p-6 md:p-10">
        <div
          className={`relative w-full ${maxWidth} bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border rounded-2xl overflow-hidden shadow-2xl transition-[transform,opacity] duration-200 ease-out ${containerClassName}`}
          onClick={(e) => e.stopPropagation()}
        >
          {showCloseButton ? (
            <button
              onClick={onClose}
              className={closeButtonClassName}
              aria-label="Close modal"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          ) : null}
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default memo(Modal);
