import React from 'react';
import { Home, MapPin, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Button } from '../components/Button';
import { useBooking } from '../hooks/useBooking';

export const NoDrivers: React.FC = () => {
  const navigate = useNavigate();
  const { state, startDriverSearch, resetBooking } = useBooking();

  const handleRetry = () => {
    startDriverSearch(false);
    navigate('/searching');
  };

  const handleChangePickup = () => {
    navigate('/locations');
  };

  const handleBackHome = () => {
    resetBooking();
    navigate('/');
  };

  return (
    <AppShell hideBottomNav>
      <div className="max-w-lg mx-auto py-4 sm:py-8">
        <section className="bg-white rounded-3xl border border-[#E5EAF1] p-6 sm:p-8 text-center shadow-xs">
          {/* Custom SVG Empty Radar Illustration */}
          <div className="w-32 h-32 mx-auto flex items-center justify-center" aria-hidden="true">
            <svg viewBox="0 0 140 140" fill="none" className="w-full h-full">
              <circle cx="70" cy="70" r="58" fill="#F7F9FC" stroke="#E5EAF1" strokeWidth="2" />
              <circle
                cx="70"
                cy="70"
                r="40"
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <path
                d="M70 42C59.5 42 51 50.5 51 61C51 74.5 70 96 70 96C70 96 89 74.5 89 61C89 50.5 80.5 42 70 42Z"
                fill="#FFF7ED"
                stroke="#FF8A3D"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <circle cx="70" cy="61" r="6" fill="#14213D" />
              <path
                d="M95 39L105 29M105 39L95 29"
                stroke="#DC2626"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D] mt-4">
            No drivers nearby
          </h1>
          <p className="text-sm sm:text-base text-[#64748B] mt-2.5 max-w-sm mx-auto">
            We couldn't find an available driver in your area right now. Please try again.
          </p>

          <div className="mt-5 bg-[#F7F9FC] rounded-2xl border border-[#E5EAF1] p-3.5 text-left text-xs text-[#64748B]">
            <p className="font-semibold text-[#172033]">Requested pickup</p>
            <p className="mt-0.5 truncate">{state.pickup}</p>
          </div>

          <div className="mt-6 space-y-3">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={handleRetry}
              iconLeft={<RefreshCw className="w-4 h-4" />}
            >
              Try Again
            </Button>

            <Button
              variant="outline"
              size="lg"
              fullWidth
              onClick={handleChangePickup}
              iconLeft={<MapPin className="w-4 h-4" />}
            >
              Change Pickup Location
            </Button>

            <Button
              variant="ghost"
              size="lg"
              fullWidth
              onClick={handleBackHome}
              iconLeft={<Home className="w-4 h-4" />}
            >
              Back to Home
            </Button>
          </div>
        </section>
      </div>
    </AppShell>
  );
};
