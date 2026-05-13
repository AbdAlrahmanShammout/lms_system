'use client';

import { ReactNode, useEffect, useId } from 'react';

type ModalProps = {
  readonly children: ReactNode;
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly title: string;
};

/**
 * Renders a modal dialog with backdrop click and Escape key dismissal.
 */
export function Modal({ children, isOpen, onClose, title }: ModalProps) {
  const labelId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      aria-labelledby={labelId}
      className="modal-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <section
        aria-modal="true"
        className="modal-card"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <header className="modal-header">
          <h3 className="modal-title" id={labelId}>
            {title}
          </h3>
          <button aria-label="Close dialog" className="modal-close-button" onClick={onClose} type="button">
            ×
          </button>
        </header>
        <div className="modal-body">{children}</div>
      </section>
    </div>
  );
}
