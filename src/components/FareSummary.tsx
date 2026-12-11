import React from 'react';
import { ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import { VehicleOption } from '../types';
import { Button } from './Button';

interface FareSummaryProps {
  vehicle: VehicleOption;
  baseFare: number;
  distanceKm: number;
  discountAmount: number;
  appliedPromoCode: string | null;
  totalFare: number;
  onConfirmRide: () => void;
}

export const FareSummary: React.FC<FareSummaryProps> = ({
  vehicle,
  baseFare,
  distanceKm,
  discountAmount,
  appliedPromoCode,
  totalFare,
  onConfirmRide,
}) => {
  return (
    <section
      aria-label="Fare summary"
      className="bg-white rounded-2xl border border-[#E5EAF1] p-5 shadow-xs"
    >
      <div className="flex items-center justify-between pb-3.5 border-b border-[#E5EAF1]">
        <h2 className="font-display text-base font-bold text-[#172033]">Fare Summary</h2>
        <span className="text-xs font-medium text-[#64748B] tabular-nums">
          {vehicle.name} · {vehicle.arrivalMinutes} min ETA
        </span>
      </div>

      <dl className="mt-4 space-y-2.5 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-[#64748B]">Selected vehicle</dt>
          <dd className="font-semibold text-[#172033]">
            {vehicle.name} ({vehicle.capacityLabel})
          </dd>
        </div>

        <div className="flex items-center justify-between">
          <dt className="text-[#64748B]">Estimated distance</dt>
          <dd className="font-medium text-[#172033] tabular-nums">{distanceKm.toFixed(1)} km</dd>
        </div>

        <div className="flex items-center justify-between">
          <dt className="text-[#64748B]">Base trip fare</dt>
          <dd className="font-medium text-[#172033] tabular-nums">₹{baseFare}</dd>
        </div>

        {discountAmount > 0 && appliedPromoCode && (
          <div className="flex items-center justify-between text-[#16A34A]">
            <dt className="inline-flex items-center gap-1.5 font-medium">
              <Tag className="w-3.5 h-3.5" aria-hidden="true" />
              Promo ({appliedPromoCode})
            </dt>
            <dd className="font-semibold tabular-nums">-₹{discountAmount}</dd>
          </div>
        )}

        <div className="pt-3 mt-1 border-t border-[#E5EAF1] flex items-center justify-between">
          <dt className="font-display text-base font-bold text-[#172033]">Total estimated fare</dt>
          <dd className="font-display text-2xl font-bold text-[#14213D] tabular-nums">
            ₹{totalFare}
          </dd>
        </div>
      </dl>

      <div className="hidden lg:block mt-5">
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={onConfirmRide}
          iconRight={<ArrowRight className="w-5 h-5" />}
        >
          Confirm Ride · ₹{totalFare}
        </Button>
      </div>

      <p className="mt-3.5 flex items-center gap-2 text-xs text-[#64748B]">
        <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" aria-hidden="true" />
        <span>Upfront fare protection · Pay via UPI, Cash, or Card after trip</span>
      </p>
    </section>
  );
};
