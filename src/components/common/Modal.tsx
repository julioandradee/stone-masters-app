import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  footerClassName?: string;
  maxWidth?: string; // e.g. 'max-w-md', 'max-w-lg', 'max-w-2xl'
  className?: string;
  headerClassName?: string;
  bodyClassName?: string;
  topContent?: React.ReactNode;
  hideHeader?: boolean;
  bodyRef?: React.Ref<HTMLDivElement>;
  zIndex?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  footer,
  footerClassName = '',
  maxWidth = 'max-w-md',
  className = '',
  headerClassName = '',
  bodyClassName = '',
  topContent,
  hideHeader = false,
  bodyRef,
  zIndex,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const modalContent = (
    <div
      onClick={onClose}
      className={`fixed inset-0 ${zIndex || 'z-50'} !m-0 !mt-0 flex items-center justify-center p-2.5 sm:p-4 theme-modal-backdrop animate-backdrop-in`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full ${maxWidth} theme-modal-box rounded-3xl overflow-hidden flex flex-col max-h-[92vh] animate-modal-in ${className}`}
      >
        {/* Modal Header - Fixed shrink-0 */}
        {!hideHeader && (
          <div
            className={`flex items-center justify-between px-4 py-3 sm:py-3.5 theme-modal-header shrink-0 ${headerClassName}`}
          >
            <div className="flex items-center gap-2 min-w-0 pr-2">
              {typeof title === 'string' ? (
                <div>
                  <h3 className="font-title font-black text-sm sm:text-base text-white uppercase tracking-wider truncate">
                    {title}
                  </h3>
                  {subtitle && (
                    <p className="text-[11px] text-slate-400 font-sans truncate">{subtitle}</p>
                  )}
                </div>
              ) : (
                <div className="min-w-0">
                  {title}
                  {subtitle && (
                    <p className="text-[11px] text-slate-400 font-sans truncate">{subtitle}</p>
                  )}
                </div>
              )}
            </div>

            {/* Ícone em X único para fechar no canto superior direito */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors shrink-0"
              title="Fechar"
              aria-label="Fechar modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Conteúdo Topo opcional - Fixed shrink-0 para impedir deslocamento ou encolhimento */}
        {topContent && (
          <div className="shrink-0 flex-shrink-0">
            {topContent}
          </div>
        )}

        {/* Modal Body - Scrollável independente com min-h-0 flex */}
        <div
          ref={bodyRef}
          className={`overflow-y-auto flex-1 min-h-0 ${bodyClassName}`}
        >
          {children}
        </div>

        {/* Modal Footer - Fixed shrink-0 */}
        {footer && (
          <div className={`border-t border-stone-border bg-stone-darkest shrink-0 flex-shrink-0 ${footerClassName}`}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  // Render via React Portal direto no document.body para isolar completamente de containers pais e evitar margin-top herdado
  if (typeof document !== 'undefined') {
    return createPortal(modalContent, document.body);
  }

  return modalContent;
};
