import { useEffect, useState } from 'react';
import { AlertCircle, Ticket, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TICKET_TIERS, type TicketTier } from '../data/concertData';
import { EDITORIAL_EASE } from './Parallax';

interface TicketInfoModalProps {
  isOpen: boolean;
  selectedTier: TicketTier | null;
  onClose: () => void;
  onProceedToInquiry: (tierName: string) => void;
}

export default function TicketInfoModal({
  isOpen,
  selectedTier,
  onClose,
  onProceedToInquiry,
}: TicketInfoModalProps) {
  const [previewTier, setPreviewTier] = useState<TicketTier>(
    selectedTier ?? TICKET_TIERS[2],
  );

  useEffect(() => {
    if (isOpen) {
      setPreviewTier(selectedTier ?? TICKET_TIERS[2]);
    }
  }, [isOpen, selectedTier]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ticket-info-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="relative z-10 max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-sm border border-cream/18 bg-charcoal p-4 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-cream/12 pb-5">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] text-crimson-bright uppercase">
                  Ticket Information &amp; Proposed Allocations
                </p>
                <h3
                  id="ticket-info-modal-title"
                  className="font-display mt-2 text-2xl font-bold text-cream uppercase sm:text-3xl"
                >
                  {previewTier.name} · {previewTier.illustrativePrice}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close ticket information modal"
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-cream/15 text-cream-muted transition-colors hover:border-cream/40 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-sm border border-crimson/60 bg-[#180A0C] p-4">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-crimson-bright" />
              <div className="text-sm leading-relaxed text-cream-muted">
                <p className="font-semibold text-cream">
                  Illustrative Proposal — Not a Confirmed Ticket Offer
                </p>
                <p className="mt-1">
                  Ticket prices, seat counts, and tier inclusions shown here are proposed
                  estimates by Golden Stage Events. Official ticketing will only open via an
                  authorized ticketing partner once artist, venue, and date are confirmed.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-xs font-semibold tracking-wider text-cream-muted uppercase">
                  Proposed 10,000-Capacity Breakdown
                </h4>
                <span className="text-[11px] text-cream-muted/80">Select a tier to compare</span>
              </div>
              <div className="mt-3 divide-y divide-cream/10 rounded-sm border border-cream/12 bg-obsidian">
                {TICKET_TIERS.map((tier) => {
                  const isSelected = tier.id === previewTier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setPreviewTier(tier)}
                      className={`flex w-full flex-col justify-between gap-2 p-4 text-left transition-colors sm:flex-row sm:items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-crimson-bright ${
                        isSelected ? 'bg-[#170D0E]' : 'hover:bg-charcoal/70'
                      }`}
                    >
                      <div>
                        <p className="font-display text-lg font-semibold text-cream uppercase">
                          {tier.name}
                        </p>
                        <p className="text-xs text-cream-muted">{tier.viewingZone}</p>
                      </div>
                      <div className="flex items-center justify-between gap-4 sm:justify-end sm:gap-6 sm:text-right">
                        <div>
                          <p className="text-[11px] text-cream-muted uppercase">Allocation</p>
                          <p className="font-mono-tabular text-sm font-semibold text-cream">
                            {tier.proposedAllocation}
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] text-cream-muted uppercase">Illustrative</p>
                          <p className="font-mono-tabular text-sm font-semibold text-crimson-bright">
                            {tier.illustrativePrice}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-cream/12 pt-6 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-cream/20 px-6 py-2.5 text-xs font-semibold tracking-wider text-cream-muted uppercase transition-colors hover:border-cream/45 hover:text-cream"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onProceedToInquiry(previewTier.name);
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-crimson px-6 py-2.5 text-xs font-semibold tracking-wider text-cream uppercase transition-colors hover:bg-crimson-bright"
              >
                <Ticket className="h-4 w-4" />
                <span>Inquire About {previewTier.name}</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
