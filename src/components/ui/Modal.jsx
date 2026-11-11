import React, { useEffect, useRef, useState, memo } from 'react';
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
  const [isEntered, setIsEntered] = useState(false);
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!isOpen) {
      setIsEntered(false);
      return undefined;
    }

    const rafId = requestAnimationFrame(() => {
      setIsEntered(true);
    });

    const previousFocus = document.activeElement;
    const appRoot = document.getElementById('app');
    appRoot?.setAttribute('inert', '');

    const getFocusable = () =>
      Array.from(
        dialogRef.current?.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) ?? []
      );

    (getFocusable()[0] ?? dialogRef.current)?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCloseRef.current?.();
        return;
      }
      if (e.key !== 'Tab') return;

      const focusable = getFocusable();
      if (focusable.length === 0) {
        e.preventDefault();
        dialogRef.current?.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
      appRoot?.removeAttribute('inert');
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={ariaLabel}>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-200 ease-out ${
          isEntered ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      />

      {/* Center Container with scroll for larger dialogs */}
      <div
        className="fixed inset-0 z-10 overflow-y-auto flex items-center justify-center p-4 sm:p-6 md:p-10"
        onClick={onClose}
      >
        <div
          ref={dialogRef}
          tabIndex={-1}
          className={`relative w-full ${maxWidth} bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border rounded-2xl overflow-hidden shadow-2xl transition-[transform,opacity] duration-200 ease-out ${
            isEntered ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-1'
          } ${containerClassName}`}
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
