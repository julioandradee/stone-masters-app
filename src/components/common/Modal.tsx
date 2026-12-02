import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import guacheTexture from '../../../assets/guache-texture.jpg';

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
        className={`relative w-full ${maxWidth} cfp-light-panel border border-stone-borderLight shadow-[0_28px_70px_rgba(0,0,0,0.85)] rounded-2xl overflow-hidden flex flex-col max-h-[92vh] animate-modal-in ${className}`}
      >
        {/* Modal Header - Fixed shrink-0 */}
        {!hideHeader && (
          <div
            className={`relative flex items-center justify-between px-4 py-3.5 cfp-hero-dark border-b-2 border-stone-border shrink-0 overflow-hidden ${headerClassName}`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-25 mix-blend-overlay"
              style={{ backgroundImage: `url(${guacheTexture})` }}
            />

            <div className="relative z-10 flex items-center gap-2.5 min-w-0 pr-2">
              {typeof title === 'string' ? (
                <div className="min-w-0">
                  <h3 className="font-title font-black italic text-sm sm:text-base text-white uppercase tracking-wider truncate flex items-center gap-2">
                    <span className="inline-block w-1.5 h-4 bg-stone-orange cfp-skew shrink-0" />
                    <span className="truncate">{title}</span>
                  </h3>
                  {subtitle && (
                    <p className="text-[11px] text-slate-300 font-medium truncate mt-0.5 flex items-center gap-1">
                      <span className="text-stone-orange font-black">/</span>
                      <span className="truncate">{subtitle}</span>
                    </p>
                  )}
                </div>
              ) : (
                <div className="min-w-0">
                  {title}
                  {subtitle && (
                    <p className="text-[11px] text-slate-300 font-medium truncate mt-0.5 flex items-center gap-1">
                      <span className="text-stone-orange font-black">/</span>
                      <span className="truncate">{subtitle}</span>
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Botão X inclinado padrão Cyber-Fantasy Punk */}
            <button
              type="button"
              onClick={onClose}
              className="relative z-10 cfp-skew w-9 h-8 bg-white hover:bg-slate-100 text-stone-darkest rounded-sm flex items-center justify-center shadow-md transition-colors shrink-0 cursor-pointer"
              title="Fechar"
              aria-label="Fechar modal"
            >
              <X className="w-4 h-4 cfp-unskew text-stone-orange stroke-[3]" />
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
          <div className={`border-t border-slate-300 bg-white/85 shrink-0 flex-shrink-0 ${footerClassName}`}>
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
