import React, { memo } from 'react';
import Modal from '@/components/ui/Modal';

function CertModal({ cert, onClose }) {
  if (!cert) return null;

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      maxWidth="max-w-4xl lg:max-w-5xl"
      ariaLabel={cert.title}
    >
      <div className="w-full bg-neutral-950 flex items-center justify-center p-2 sm:p-4 min-h-[320px] max-h-[75vh] overflow-hidden">
        <img
          src={cert.fullImage || cert.thumbnail}
          alt={cert.title}
          className="w-full h-auto max-h-[70vh] object-contain rounded rounded-t-[calc(theme(borderRadius.2xl)-theme(spacing.2)-1px)] sm:rounded-t-none shadow-2xl"
          loading="eager"
          decoding="async"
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
    </Modal>
  );
}

export default memo(CertModal);
