import React from 'react';
import { ArrowRight, CheckCircle2, Clock, MapPin, RotateCcw, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Button } from '../components/Button';
import { useBooking } from '../hooks/useBooking';

export const Activity: React.FC = () => {
  const navigate = useNavigate();
  const { state, confirmLocations } = useBooking();

  const handleRebook = (pickup: string, destination: string) => {
    confirmLocations(pickup, destination);
    navigate('/vehicles');
  };

  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
          Your activity
        </h1>
        <p className="text-sm text-[#64748B] mt-1">
          Track active bookings or rebook recent Bengaluru trips
        </p>
      </div>

      {state.bookingStatus === 'DRIVER_ASSIGNED' && state.driver && (
        <section
          aria-label="Active trip"
          className="bg-[#14213D] text-white rounded-3xl p-5 sm:p-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <p className="text-xs font-semibold text-[#38BDF8]">Live Ride in Progress</p>
            <h2 className="font-display text-lg font-bold mt-1">
              {state.driver.name} · {state.driver.vehicle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {state.pickup} → {state.destination}
            </p>
          </div>
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate('/driver-assigned')}
            iconRight={<ArrowRight className="w-4 h-4" />}
          >
            Track Driver
          </Button>
        </section>
      )}

      <section aria-labelledby="past-trips-heading" className="space-y-3">
        <h2 id="past-trips-heading" className="font-display text-base font-bold text-[#172033]">
          Recent trips
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {state.tripHistory.map((trip) => (
            <article
              key={trip.id}
              className="bg-white rounded-2xl border border-[#E5EAF1] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#64748B]">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {trip.dateLabel}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      trip.status === 'Completed' ? 'text-[#16A34A]' : 'text-[#DC2626]'
                    }`}
                  >
                    {trip.status === 'Completed' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {trip.status}
                  </span>
                </div>

                <div className="mt-3 space-y-1.5">
                  <p className="text-sm font-semibold text-[#172033] flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" aria-hidden="true" />
                    <span className="truncate">{trip.pickup}</span>
                  </p>
                  <p className="text-sm font-semibold text-[#172033] flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#FF8A3D] shrink-0" aria-hidden="true" />
                    <span className="truncate">{trip.destination}</span>
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E5EAF1] flex items-center justify-between gap-3">
                <div className="text-xs text-[#64748B] tabular-nums">
                  <span className="font-semibold text-[#14213D] text-sm">₹{trip.fare}</span>
                  {' · '}
                  {trip.vehicleName} · {trip.distanceKm.toFixed(1)} km
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleRebook(trip.pickup, trip.destination)}
                  iconLeft={<RotateCcw className="w-3.5 h-3.5" />}
                >
                  Rebook
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </AppShell>
  );
};
