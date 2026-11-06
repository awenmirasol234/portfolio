import React from 'react';
import Modal from './Modal';

export default function CertModal({ cert, onClose }) {
  if (!cert) return null;

  return (
    <Modal
      isOpen={Boolean(cert)}
      onClose={onClose}
      maxWidth="max-w-2xl"
      ariaLabel={cert.title}
    >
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
    </Modal>
  );
}
