import { useEffect, useRef } from 'react';
import { templates } from '../data/templates';

export default function TemplateModal({ isOpen, onClose, onSelect }) {
  const modalRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Select a template"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        ref={modalRef}
        className="relative glass-strong rounded-2xl p-6 w-full max-w-xl max-h-[80vh] overflow-auto shadow-2xl shadow-black/30 toast-enter"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-dark-100">Templates</h2>
            <p className="text-xs text-dark-400 mt-0.5">Choose a template to get started</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-dark-400 hover:text-dark-100 hover:bg-dark-700/50 transition-smooth"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Templates grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {templates.map((template) => (
            <button
              key={template.id}
              onClick={() => {
                onSelect(template);
                onClose();
              }}
              className="group text-left p-4 rounded-xl border border-dark-700/50 hover:border-accent-500/30 bg-dark-800/40 hover:bg-dark-800/80 transition-smooth hover:shadow-lg hover:shadow-accent-500/5"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{template.icon}</span>
                <div>
                  <h3 className="text-sm font-semibold text-dark-100 group-hover:text-accent-400 transition-smooth">
                    {template.name}
                  </h3>
                  <p className="text-xs text-dark-500">{template.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
