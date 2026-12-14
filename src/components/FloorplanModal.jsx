import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';

const FloorplanModal = ({ plan, onClose }) => {
  const dialogRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (plan && !dialog.open) {
      dialog.showModal();
    } else if (!plan && dialog.open) {
      dialog.close();
    }
  }, [plan]);

  // Safari fallback for light-dismiss when native closedby="any" is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleClose = () => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    onClose();
  };

  const handleInquire = () => {
    if (!plan) return;
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    onClose();
    navigate('/contact');
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="floorplan-modal-title"
      onClose={onClose}
      className="m-auto w-[94vw] max-w-5xl max-h-[90vh] bg-transparent p-0 border-0 overflow-visible"
    >
      {plan && (
        <div className="flex flex-col max-h-[90vh] rounded-3xl shadow-2xl bg-transparent">
          {/* Header */}
          <div className="flex items-start justify-between p-6 md:p-8 border-b border-charcoal/10 bg-[#f6f4ef] rounded-t-3xl">
            <div>
              <span className="font-sans uppercase tracking-[0.2em] text-[0.65rem] text-bronze font-semibold mb-1.5 block">
                {plan.type} · {plan.baths} {plan.baths === 1 ? 'Bath' : 'Baths'}
              </span>
              <h1 id="floorplan-modal-title" className="font-serif text-3xl md:text-5xl text-charcoal mb-2">
                {plan.name}
              </h1>
              <div className="flex flex-wrap items-center gap-4 font-sans text-sm text-charcoal/75">
                <span className="font-semibold">{plan.sqft.toLocaleString()} Sq. Ft.</span>
                <span className="w-1 h-1 rounded-full bg-charcoal/30" />
                {plan.contactUs || !plan.price ? (
                  <span>Contact for Pricing</span>
                ) : (
                  <span className="font-medium">${plan.price.toLocaleString()} /mo</span>
                )}
              </div>
            </div>

            <button
              type="button"
              autoFocus
              className="p-3 bg-white hover:bg-charcoal hover:text-white rounded-full transition-colors border border-charcoal/10 shadow-xs cursor-pointer"
              onClick={handleClose}
              aria-label="Close floorplan details"
            >
              <X size={22} />
            </button>
          </div>

          {/* Body / Floorplan Image */}
          <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-white flex items-center justify-center relative min-h-[38vh]">
            <div className="absolute inset-0 bg-linen/20 z-0 pointer-events-none" />
            {plan.image ? (
              <img
                src={plan.image}
                alt={`${plan.name} floorplan layout`}
                className="w-full max-w-2xl max-h-[55vh] object-contain mix-blend-multiply relative z-10"
              />
            ) : (
              <div className="font-serif text-charcoal/25 text-3xl relative z-10">Drawing in Progress</div>
            )}
          </div>

          {/* Footer Action */}
          <div className="p-5 md:p-6 bg-charcoal rounded-b-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-sans text-xs text-linen/70">
              Leasing coming soon at 23 Sycolin Rd SE · Pricing subject to change.
            </p>
            <button
              type="button"
              className="inline-flex items-center justify-center space-x-2.5 bg-linen text-charcoal px-7 py-3.5 rounded-full font-sans uppercase tracking-widest text-xs font-semibold hover:bg-white transition-colors shadow-lg cursor-pointer flex-none"
              onClick={handleInquire}
            >
              <span>Leasing Info</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
};

export default FloorplanModal;
