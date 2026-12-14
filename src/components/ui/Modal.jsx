import { useEffect, useRef, memo } from 'react';
import { createPortal } from 'react-dom';
import { CloseIcon } from '@/components/ui/Icons';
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
  closeButtonClassName = 'absolute top-3 right-3 sm:top-4 sm:right-4 z-30 w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-black/70 hover:bg-black/90 active:scale-95 text-white backdrop-blur-md border border-white/20 shadow-lg transition-[background-color,transform,border-color] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-white',
  containerClassName = '',
  contentClassName = '',
  scrollable = true,
}) {
  useScrollLock(isOpen);
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousFocus = document.activeElement;
    const appRoot = document.getElementById('app') || document.getElementById('root');
    const appRootWasInert = appRoot?.hasAttribute('inert') ?? false;
    appRoot?.setAttribute('inert', '');

    const getFocusable = () =>
      Array.from(
        dialogRef.current?.querySelectorAll(
          'a[href], area[href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [contenteditable="true"], [tabindex]:not([tabindex="-1"])'
        ) ?? []
      ).filter((element) => element.getClientRects().length > 0);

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
      window.removeEventListener('keydown', handleKeyDown);
      if (!appRootWasInert) appRoot?.removeAttribute('inert');
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [isOpen]);

  if (!isOpen) return null;
  if (typeof document === 'undefined') return null;

  let closeButton = null;
  if (showCloseButton) {
    closeButton = (
      <button
        onClick={onClose}
        className={closeButtonClassName}
        aria-label="Close modal"
      >
        <CloseIcon className="w-5 h-5" />
      </button>
    );
  }

  let modalContent = children;
  if (scrollable) {
    modalContent = (
      <div className={`overflow-y-auto flex-1 overscroll-contain ${contentClassName}`}>
        {children}
      </div>
    );
  }

  return createPortal(
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={ariaLabel}>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 modal-backdrop-enter"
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
          className={`relative w-full ${maxWidth} max-h-[calc(100dvh-2rem)] sm:max-h-[calc(100dvh-3rem)] md:max-h-[calc(100dvh-4rem)] flex flex-col my-auto bg-paper-card dark:bg-carbon-card border border-paper-border dark:border-carbon-border rounded-2xl overflow-hidden shadow-2xl modal-panel-enter ${containerClassName}`}
          onClick={(e) => e.stopPropagation()}
        >
          {closeButton}
          {modalContent}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default memo(Modal);
