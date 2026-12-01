import React from 'react';
import { useNavigation } from '../../context';
import { CLINIC_INFO } from '../../data/clinicData';

export default function ConfirmationModal() {
  const { confirmationModalData, setConfirmationModalData } = useNavigation();

  if (!confirmationModalData) return null;

  const isMedicine = confirmationModalData.type === 'medicine';
  const { name, phone, medicines, notes } = confirmationModalData;
  const detailsText = isMedicine ? medicines : notes;

  const title = isMedicine ? 'Medicine Enquiry Ready' : 'Consultation Enquiry Ready';
  const summaryLabel = isMedicine ? 'Medicines / Order' : 'Consultation Query';

  const waMessage = isMedicine
    ? `Namaste ${CLINIC_INFO.shortName}!\n• Name: ${name}\n• Phone: ${phone}\n• Medicines / Order:\n${medicines}`
    : `Namaste ${CLINIC_INFO.shortName}!\n• Name: ${name}\n• Phone: ${phone}\n• Query:\n${notes || 'Consultation Enquiry'}`;

  const waLink = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(waMessage)}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={() => setConfirmationModalData(null)}
    >
      <div
        className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-sand space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sage-100 text-sage-700 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h3 id="modal-title" className="font-serif text-xl font-semibold text-ink leading-tight">
              {title}
            </h3>
            <p className="text-xs text-muted mt-0.5">
              WhatsApp opened — tap <strong className="text-ink">Send</strong> there to reach our desk.
            </p>
          </div>
        </div>

        {/* Clean Key-Value Summary */}
        <div className="rounded-xl bg-alabaster border border-sand p-3.5 text-xs space-y-2">
          <div className="flex items-center justify-between gap-3">
            <span className="text-muted">Name</span>
            <span className="font-semibold text-ink text-right">{name}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-muted">Phone</span>
            <span className="font-semibold text-ink text-right">{phone}</span>
          </div>
          {detailsText && (
            <div className="pt-2 border-t border-sand/80 space-y-1">
              <span className="text-muted block">{summaryLabel}</span>
              <p className="font-medium text-ink leading-relaxed line-clamp-2 whitespace-pre-line">
                {detailsText}
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-1">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Reopen WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setConfirmationModalData(null)}
            className="btn-secondary"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
