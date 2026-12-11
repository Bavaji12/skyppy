import React, { useState } from 'react';
import { Check, Tag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Button } from '../components/Button';
import { useBooking } from '../hooks/useBooking';

export const Offers: React.FC = () => {
  const navigate = useNavigate();
  const { state, offers, applyPromoCode } = useBooking();
  const [feedback, setFeedback] = useState<{ code: string; message: string; ok: boolean } | null>(
    null
  );

  const handleApply = (code: string) => {
    const result = applyPromoCode(code);
    setFeedback({ code, message: result.message, ok: result.applied });
  };

  return (
    <AppShell>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
            Commuter offers
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Apply savings directly to your current ride estimate
          </p>
        </div>
        <Button variant="navy" size="md" onClick={() => navigate('/vehicles')}>
          Choose Vehicle
        </Button>
      </div>

      {feedback && (
        <div
          role="status"
          className={`mb-5 p-4 rounded-2xl border text-sm font-medium flex items-center justify-between gap-3 ${
            feedback.ok
              ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#15803D]'
              : 'bg-[#FFF7ED] border-[#FED7AA] text-[#9A3412]'
          }`}
        >
          <span>{feedback.message}</span>
          {feedback.ok && (
            <button
              type="button"
              onClick={() => navigate('/vehicles')}
              className="font-semibold underline whitespace-nowrap shrink-0"
            >
              View Fare →
            </button>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {offers.map((offer) => {
          const isApplied = state.appliedPromoCode === offer.code;
          return (
            <article
              key={offer.code}
              className={`bg-white rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                isApplied ? 'border-[#16A34A] ring-1 ring-[#16A34A]' : 'border-[#E5EAF1]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#14213D] bg-[#F7F9FC] border border-[#E5EAF1] px-2.5 py-1 rounded-lg">
                    <Tag className="w-3.5 h-3.5 text-[#FF8A3D]" aria-hidden="true" />
                    {offer.code}
                  </span>
                  <span className="text-xs text-[#64748B]">Valid till {offer.validUntil}</span>
                </div>

                <h2 className="font-display text-lg font-bold text-[#172033] mt-3">
                  {offer.title}
                </h2>
                <p className="text-sm text-[#64748B] mt-1">{offer.description}</p>
                <p className="text-xs text-[#64748B] mt-3 tabular-nums">
                  Minimum base fare: ₹{offer.minFare}
                </p>
              </div>

              {isApplied ? (
                <Button
                  variant="outline"
                  size="md"
                  fullWidth
                  onClick={() => applyPromoCode(null)}
                  iconLeft={<Check className="w-4 h-4 text-[#16A34A]" />}
                >
                  Applied · Remove
                </Button>
              ) : (
                <Button
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={() => handleApply(offer.code)}
                >
                  Apply ₹{offer.discountAmount} Off
                </Button>
              )}
            </article>
          );
        })}
      </div>
    </AppShell>
  );
};
