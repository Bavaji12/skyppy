import React from 'react';
import { ArrowLeft, ArrowRight, Clock, MapPin, Navigation, Route, Tag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Button } from '../components/Button';
import { FareSummary } from '../components/FareSummary';
import { VehicleCard } from '../components/VehicleCard';
import { useBooking } from '../hooks/useBooking';

export const VehicleSelection: React.FC = () => {
  const navigate = useNavigate();
  const {
    state,
    vehicles,
    selectedVehicle,
    selectVehicle,
    getFareForVehicle,
    applyPromoCode,
    startDriverSearch,
  } = useBooking();

  const handleConfirmRide = () => {
    startDriverSearch();
    navigate('/searching');
  };

  return (
    <AppShell hideBottomNav>
      {/* Header */}
      <div className="flex items-start sm:items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => navigate('/locations')}
            aria-label="Back to location selection"
            className="min-h-[44px] min-w-[44px] rounded-xl bg-white border border-[#E5EAF1] flex items-center justify-center text-[#14213D] hover:bg-[#F7F9FC] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="font-display text-xl sm:text-2xl font-bold text-[#14213D]">
              Choose your ride
            </h1>
            <p className="text-xs sm:text-sm text-[#64748B] truncate">
              {state.pickup} → {state.destination}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('/locations')}
          className="text-xs font-semibold text-[#14213D] hover:text-[#FF8A3D] whitespace-nowrap shrink-0 min-h-[40px] px-2 transition-colors"
        >
          Edit route
        </button>
      </div>

      {/* Trip Summary Card */}
      <section
        aria-label="Trip summary"
        className="bg-white rounded-2xl border border-[#E5EAF1] p-4 sm:p-5 mb-6 shadow-xs"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-7 space-y-2.5">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-lg bg-[#38BDF8]/20 text-[#14213D] flex items-center justify-center shrink-0">
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="text-[11px] font-medium text-[#64748B] block">Pickup</span>
                <p className="text-sm font-semibold text-[#172033] truncate">{state.pickup}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-lg bg-[#FF8A3D]/20 text-[#14213D] flex items-center justify-center shrink-0">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="text-[11px] font-medium text-[#64748B] block">Destination</span>
                <p className="text-sm font-semibold text-[#172033] truncate">{state.destination}</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 flex items-center md:justify-end gap-6 pt-3 md:pt-0 border-t md:border-t-0 md:border-l border-[#E5EAF1] md:pl-6">
            <div>
              <span className="text-xs text-[#64748B] flex items-center gap-1">
                <Route className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                Distance
              </span>
              <p className="font-display text-base sm:text-lg font-bold text-[#14213D] tabular-nums mt-0.5">
                {state.distanceKm.toFixed(1)} km
              </p>
            </div>
            <div>
              <span className="text-xs text-[#64748B] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#FF8A3D]" aria-hidden="true" />
                Estimated journey
              </span>
              <p className="font-display text-base sm:text-lg font-bold text-[#14213D] tabular-nums mt-0.5">
                {state.estimatedMinutes} minutes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid: Vehicle Options + Fare Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-[#172033]">
              Available vehicles
            </h2>
            <span className="text-xs text-[#64748B]">Tap to compare fares</span>
          </div>

          <div role="radiogroup" aria-label="Vehicle options" className="space-y-3">
            {vehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                fare={getFareForVehicle(vehicle.id)}
                selected={state.selectedVehicleId === vehicle.id}
                onSelect={selectVehicle}
              />
            ))}
          </div>

          {/* Quick Promo Bar */}
          <div className="bg-white rounded-2xl border border-[#E5EAF1] p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Tag className="w-4 h-4 text-[#FF8A3D] shrink-0" aria-hidden="true" />
              {state.appliedPromoCode ? (
                <p className="text-xs sm:text-sm text-[#16A34A] font-medium truncate">
                  Promo <strong className="font-semibold">{state.appliedPromoCode}</strong> applied (-₹
                  {state.discountAmount})
                </p>
              ) : (
                <p className="text-xs sm:text-sm text-[#64748B] truncate">
                  Have a Bengaluru commuter promo code?
                </p>
              )}
            </div>

            {state.appliedPromoCode ? (
              <button
                type="button"
                onClick={() => applyPromoCode(null)}
                className="text-xs font-semibold text-[#DC2626] hover:underline whitespace-nowrap shrink-0 min-h-[36px] px-2"
              >
                Remove
              </button>
            ) : (
              <Link
                to="/offers"
                className="text-xs font-semibold text-[#14213D] hover:text-[#FF8A3D] whitespace-nowrap shrink-0 py-2 px-2"
              >
                Apply offer →
              </Link>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-20">
          <FareSummary
            vehicle={selectedVehicle}
            baseFare={state.baseFare}
            distanceKm={state.distanceKm}
            discountAmount={state.discountAmount}
            appliedPromoCode={state.appliedPromoCode}
            totalFare={state.fare}
            onConfirmRide={handleConfirmRide}
          />
        </div>
      </div>

      {/* Mobile Sticky One-Hand Thumb-Zone Confirm Ride CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E5EAF1] px-4 py-3 pb-safe">
        <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
          <div className="min-w-0">
            <p className="text-xs text-[#64748B] truncate">
              {selectedVehicle.name} · {selectedVehicle.arrivalMinutes} min
            </p>
            <p className="font-display text-lg font-bold text-[#14213D] tabular-nums leading-tight">
              ₹{state.fare}
            </p>
          </div>
          <Button
            variant="primary"
            size="lg"
            onClick={handleConfirmRide}
            className="flex-1 max-w-[230px]"
            iconRight={<ArrowRight className="w-5 h-5" />}
          >
            Confirm Ride
          </Button>
        </div>
      </div>
    </AppShell>
  );
};
