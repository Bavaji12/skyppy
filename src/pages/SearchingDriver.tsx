import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Navigation, SlidersHorizontal, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Button } from '../components/Button';
import { LoadingAnimation } from '../components/LoadingAnimation';
import { useBooking } from '../hooks/useBooking';

export const SearchingDriver: React.FC = () => {
  const navigate = useNavigate();
  const {
    state,
    selectedVehicle,
    completeDriverSearch,
    cancelSearch,
    setSimulateNoDrivers,
    startDriverSearch,
  } = useBooking();

  const [progress, setProgress] = useState(8);
  const simulateRef = useRef(state.simulateNoDrivers);
  simulateRef.current = state.simulateNoDrivers;

  useEffect(() => {
    if (state.bookingStatus !== 'SEARCHING') {
      startDriverSearch();
    }
  }, [state.bookingStatus, startDriverSearch]);

  useEffect(() => {
    const startTime = Date.now();
    const durationMs = 3000;

    const timer = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / durationMs) * 100));
      setProgress(pct);

      if (elapsed >= durationMs) {
        window.clearInterval(timer);
        const shouldFail = simulateRef.current;
        completeDriverSearch(!shouldFail);
        navigate(shouldFail ? '/no-drivers' : '/driver-assigned', { replace: true });
      }
    }, 80);

    return () => window.clearInterval(timer);
  }, [completeDriverSearch, navigate]);

  const handleCancel = () => {
    cancelSearch();
    navigate('/vehicles');
  };

  const handleTriggerNoDrivers = () => {
    setSimulateNoDrivers(true);
    completeDriverSearch(false);
    navigate('/no-drivers', { replace: true });
  };

  return (
    <AppShell hideBottomNav>
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-3xl border border-[#E5EAF1] p-6 sm:p-8 shadow-xs text-center">
          <LoadingAnimation vehicleType={selectedVehicle.id} progress={progress} />

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D] mt-6 text-balance">
            Finding your perfect ride...
          </h1>
          <p className="text-sm sm:text-base text-[#64748B] mt-2">
            We're connecting you with nearby drivers.
          </p>

          {/* Trip Summary Block */}
          <div className="mt-7 text-left bg-[#F7F9FC] rounded-2xl border border-[#E5EAF1] p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5EAF1]">
              <div>
                <p className="text-xs text-[#64748B]">Selected vehicle</p>
                <p className="font-display text-sm sm:text-base font-bold text-[#172033]">
                  {selectedVehicle.name} · {selectedVehicle.capacityLabel}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#64748B]">Estimated fare</p>
                <p className="font-display text-lg font-bold text-[#14213D] tabular-nums">
                  ₹{state.fare}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Navigation className="w-4 h-4 text-[#38BDF8] mt-0.5 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <span className="text-[11px] font-medium text-[#64748B] block">Pickup</span>
                <p className="text-sm font-medium text-[#172033] truncate">{state.pickup}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#FF8A3D] mt-0.5 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <span className="text-[11px] font-medium text-[#64748B] block">Destination</span>
                <p className="text-sm font-medium text-[#172033] truncate">{state.destination}</p>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <Button
              variant="outline"
              size="lg"
              fullWidth
              onClick={handleCancel}
              iconLeft={<X className="w-4 h-4" />}
            >
              Cancel search
            </Button>
          </div>
        </div>

        {/* Deterministic Demo / Assessment Simulation Control */}
        <aside
          aria-label="Development simulation controls"
          className="mt-5 bg-white rounded-2xl border border-[#E5EAF1] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5">
            <SlidersHorizontal className="w-4 h-4 text-[#14213D] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-[#172033]">
                Assessment Simulation Control
              </p>
              <p className="text-xs text-[#64748B]">
                Test the deterministic no-drivers-available fallback state anytime.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSimulateNoDrivers(!state.simulateNoDrivers)}
              aria-pressed={state.simulateNoDrivers}
              className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                state.simulateNoDrivers
                  ? 'bg-[#DC2626]/10 border-[#DC2626] text-[#DC2626]'
                  : 'bg-[#F7F9FC] border-[#E5EAF1] text-[#172033] hover:border-[#38BDF8]'
              }`}
            >
              {state.simulateNoDrivers ? 'No-driver mode: ON' : 'No-driver mode: OFF'}
            </button>
            <Button variant="secondary" size="sm" onClick={handleTriggerNoDrivers}>
              Test No Drivers
            </Button>
          </div>
        </aside>
      </div>
    </AppShell>
  );
};
