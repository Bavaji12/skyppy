import React, { useState } from 'react';
import { Briefcase, Home, SlidersHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Button } from '../components/Button';
import { useBooking } from '../hooks/useBooking';

const USER_AVATAR = '/src/assets/images/user_avatar_1797001864628.jpg';

export const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { state, setSimulateNoDrivers, confirmLocations, resetBooking } = useBooking();
  const [imgError, setImgError] = useState(false);

  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
          Rider profile
        </h1>
        <p className="text-sm text-[#64748B] mt-1">
          Saved Bengaluru places and assessment simulation preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Rider Summary */}
        <section className="lg:col-span-5 bg-white rounded-2xl border border-[#E5EAF1] p-6">
          <div className="flex items-center gap-4">
            {!imgError ? (
              <img
                src={USER_AVATAR}
                alt="Ananya Rao"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-16 h-16 rounded-2xl object-cover border border-[#E5EAF1]"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-[#14213D] text-white font-display font-bold text-xl flex items-center justify-center">
                AR
              </div>
            )}
            <div>
              <h2 className="font-display text-xl font-bold text-[#172033]">Ananya Rao</h2>
              <p className="text-sm text-[#64748B]">+91 98451 20490 · Bengaluru</p>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#E5EAF1] space-y-3">
            <h3 className="font-display text-sm font-bold text-[#172033]">Saved places</h3>

            <button
              type="button"
              onClick={() => {
                confirmLocations('Whitefield, Bengaluru', 'MG Road, Bengaluru');
                navigate('/locations');
              }}
              className="w-full text-left p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E5EAF1] hover:border-[#38BDF8] transition-colors flex items-center gap-3"
            >
              <Home className="w-4 h-4 text-[#14213D] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#64748B]">Home</p>
                <p className="text-sm font-medium text-[#172033] truncate">Whitefield, Bengaluru</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                confirmLocations('Whitefield, Bengaluru', 'MG Road, Bengaluru');
                navigate('/locations');
              }}
              className="w-full text-left p-3.5 rounded-xl bg-[#F7F9FC] border border-[#E5EAF1] hover:border-[#38BDF8] transition-colors flex items-center gap-3"
            >
              <Briefcase className="w-4 h-4 text-[#FF8A3D] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#64748B]">Work</p>
                <p className="text-sm font-medium text-[#172033] truncate">MG Road, Bengaluru</p>
              </div>
            </button>
          </div>
        </section>

        {/* Assessment Simulation Settings */}
        <section className="lg:col-span-7 bg-white rounded-2xl border border-[#E5EAF1] p-6 space-y-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F7F9FC] border border-[#E5EAF1] flex items-center justify-center shrink-0">
              <SlidersHorizontal className="w-5 h-5 text-[#14213D]" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#172033]">
                Demo & Testing Controls
              </h2>
              <p className="text-sm text-[#64748B] mt-0.5">
                Deterministically test all ride-booking states including the no-drivers-available
                fallback flow.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#E5EAF1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#172033]">
                Simulate No Drivers Available
              </p>
              <p className="text-xs text-[#64748B] mt-0.5">
                When enabled, confirming a ride routes from driver search to the No Drivers Nearby
                error screen.
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={state.simulateNoDrivers}
              onClick={() => setSimulateNoDrivers(!state.simulateNoDrivers)}
              className={`min-h-[44px] px-4 rounded-xl text-xs font-semibold border transition-colors shrink-0 ${
                state.simulateNoDrivers
                  ? 'bg-[#DC2626] text-white border-[#DC2626]'
                  : 'bg-white text-[#14213D] border-[#E5EAF1] hover:border-[#38BDF8]'
              }`}
            >
              {state.simulateNoDrivers ? 'Enabled' : 'Disabled'}
            </button>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Button variant="primary" size="md" onClick={() => navigate('/vehicles')}>
              Go to Vehicle Selection
            </Button>
            <Button
              variant="outline"
              size="md"
              onClick={() => {
                resetBooking();
                navigate('/');
              }}
            >
              Reset Booking State
            </Button>
          </div>
        </section>
      </div>
    </AppShell>
  );
};
