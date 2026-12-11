import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  Mic,
  MicOff,
  Navigation,
  Phone,
  PhoneOff,
  RotateCcw,
  ShieldAlert,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import driversData from '../data/drivers.json';
import { AppShell } from '../components/AppShell';
import { Button } from '../components/Button';
import { ConfirmationModal } from '../components/ConfirmationModal';
import { DriverDetails } from '../components/DriverDetails';
import { MapIllustration } from '../components/MapIllustration';
import { useBooking } from '../hooks/useBooking';
import { DriverInfo } from '../types';

const fallbackDriver = (driversData as DriverInfo[])[0];

function formatCallDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const DriverAssigned: React.FC = () => {
  const navigate = useNavigate();
  const { state, selectedVehicle, cancelRide, resetBooking } = useBooking();

  const driver = state.driver || fallbackDriver;
  const isCancelled = state.bookingStatus === 'CANCELLED';

  const [driverProgress, setDriverProgress] = useState(0.16);
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [callPhase, setCallPhase] = useState<'ringing' | 'connected'>('ringing');
  const [callSeconds, setCallSeconds] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(false);

  const [cancelModalOpen, setCancelModalOpen] = useState(false);

  // Smooth simulated driver movement toward pickup
  useEffect(() => {
    if (isCancelled) return;
    const interval = window.setInterval(() => {
      setDriverProgress((prev) => {
        if (prev >= 0.92) return 0.92;
        return Math.min(0.92, prev + 0.015);
      });
    }, 450);

    return () => window.clearInterval(interval);
  }, [isCancelled]);

  // Simulated call timer
  useEffect(() => {
    if (!callModalOpen) {
      setCallPhase('ringing');
      setCallSeconds(0);
      setMuted(false);
      setSpeaker(false);
      return;
    }

    const connectTimer = window.setTimeout(() => {
      setCallPhase('connected');
    }, 1500);

    return () => window.clearTimeout(connectTimer);
  }, [callModalOpen]);

  useEffect(() => {
    if (!callModalOpen || callPhase !== 'connected') return;
    const tick = window.setInterval(() => {
      setCallSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(tick);
  }, [callModalOpen, callPhase]);

  const liveEtaMinutes = Math.max(1, Math.round(driver.etaMinutes * (1 - driverProgress * 0.72)));
  const statusLabel =
    driverProgress > 0.78
      ? 'Driver arriving at pickup · Just around the corner'
      : 'Driver arriving at pickup';

  const handleConfirmCancel = () => {
    cancelRide('Cancelled by rider from trip tracking');
    setCancelModalOpen(false);
  };

  const handleReturnHome = () => {
    resetBooking();
    navigate('/');
  };

  if (isCancelled) {
    return (
      <AppShell hideBottomNav>
        <div className="max-w-lg mx-auto py-8">
          <section className="bg-white rounded-3xl border border-[#E5EAF1] p-6 sm:p-8 text-center shadow-xs">
            <div className="w-16 h-16 rounded-2xl bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center mx-auto">
              <XCircle className="w-8 h-8" aria-hidden="true" />
            </div>

            <h1 className="font-display text-2xl font-bold text-[#14213D] mt-5">
              Ride cancelled
            </h1>
            <p className="text-sm sm:text-base text-[#64748B] mt-2">
              Your trip from {state.pickup} to {state.destination} has been cancelled. No
              cancellation fee was charged.
            </p>

            <div className="mt-6 bg-[#F7F9FC] rounded-2xl border border-[#E5EAF1] p-4 text-left text-xs text-[#64748B] space-y-1">
              <p className="font-semibold text-[#172033]">Booking status: CANCELLED</p>
              <p>You can book a new Bike, Auto, or Cab anytime.</p>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Button variant="primary" size="lg" fullWidth onClick={handleReturnHome}>
                Return to Home
              </Button>
              <Button
                variant="outline"
                size="lg"
                fullWidth
                onClick={() => navigate('/vehicles')}
              >
                Book Again
              </Button>
            </div>
          </section>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell hideBottomNav>
      {/* Confirmation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#16A34A]/15 text-[#16A34A] flex items-center justify-center shrink-0 mt-0.5">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-[#14213D]">
              Your ride is confirmed
            </h1>
            <p className="text-sm text-[#64748B]">Your driver is on the way.</p>
          </div>
        </div>

        <div
          role="status"
          className="inline-flex items-center gap-2 bg-white border border-[#E5EAF1] rounded-xl px-3.5 py-2 text-xs font-semibold text-[#14213D] self-start sm:self-auto"
        >
          <Navigation className="w-3.5 h-3.5 text-[#16A34A]" aria-hidden="true" />
          <span>{statusLabel}</span>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Live Tracking Map */}
        <div className="lg:col-span-7 space-y-3">
          <MapIllustration
            pickup={state.pickup}
            destination={state.destination}
            distanceKm={state.distanceKm}
            estimatedMinutes={state.estimatedMinutes}
            mode="tracking"
            driverProgress={driverProgress}
            driverEtaMinutes={liveEtaMinutes}
            className="h-64 sm:h-80 lg:h-[400px]"
          />

          <div className="flex items-center justify-between text-xs text-[#64748B] px-1">
            <span>Simulated live GPS tracking · Bengaluru</span>
            <button
              type="button"
              onClick={() => setDriverProgress(0.12)}
              className="inline-flex items-center gap-1 font-semibold text-[#14213D] hover:text-[#FF8A3D] min-h-[32px] px-2 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Replay approach
            </button>
          </div>
        </div>

        {/* Driver & Trip Details Column */}
        <div className="lg:col-span-5 space-y-4">
          <DriverDetails driver={driver} liveEtaMinutes={liveEtaMinutes} />

          {/* Trip Details Card */}
          <section
            aria-label="Trip details"
            className="bg-white rounded-2xl border border-[#E5EAF1] p-5 shadow-xs space-y-3.5"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E5EAF1]">
              <h2 className="font-display text-base font-bold text-[#172033]">Trip details</h2>
              <span className="text-xs font-medium text-[#64748B]">
                {selectedVehicle.name} · {state.distanceKm.toFixed(1)} km
              </span>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-lg bg-[#38BDF8]/20 text-[#14213D] flex items-center justify-center shrink-0 mt-0.5">
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="text-xs text-[#64748B] block">Pickup</span>
                <p className="text-sm font-semibold text-[#172033]">{state.pickup}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-lg bg-[#FF8A3D]/20 text-[#14213D] flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="text-xs text-[#64748B] block">Drop</span>
                <p className="text-sm font-semibold text-[#172033]">{state.destination}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5EAF1] flex items-center justify-between">
              <span className="text-sm text-[#64748B]">Estimated fare</span>
              <span className="font-display text-xl font-bold text-[#14213D] tabular-nums">
                ₹{state.fare}
              </span>
            </div>
          </section>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:grid grid-cols-2 gap-3 pt-1">
            <Button
              variant="navy"
              size="lg"
              fullWidth
              onClick={() => setCallModalOpen(true)}
              iconLeft={<Phone className="w-4 h-4" />}
            >
              Call Driver
            </Button>
            <Button
              variant="outline"
              size="lg"
              fullWidth
              onClick={() => setCancelModalOpen(true)}
              className="text-[#DC2626] border-[#FCA5A5] hover:bg-[#FEF2F2] hover:border-[#DC2626]"
            >
              Cancel Ride
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E5EAF1] p-4 pb-safe">
        <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto">
          <Button
            variant="navy"
            size="lg"
            fullWidth
            onClick={() => setCallModalOpen(true)}
            iconLeft={<Phone className="w-4 h-4" />}
          >
            Call Driver
          </Button>
          <Button
            variant="outline"
            size="lg"
            fullWidth
            onClick={() => setCancelModalOpen(true)}
            className="text-[#DC2626] border-[#FCA5A5] hover:bg-[#FEF2F2]"
          >
            Cancel Ride
          </Button>
        </div>
      </div>

      {/* Simulated Call Modal */}
      <ConfirmationModal
        open={callModalOpen}
        title="Calling driver"
        onClose={() => setCallModalOpen(false)}
      >
        <div className="text-center py-2">
          <img
            src={driver.avatarUrl}
            alt={`${driver.name}`}
            referrerPolicy="no-referrer"
            className="w-20 h-20 rounded-full object-cover mx-auto border-2 border-[#38BDF8]"
          />
          <h3 className="font-display text-lg font-bold text-[#14213D] mt-3">{driver.name}</h3>
          <p className="text-xs text-[#64748B] mt-0.5">
            {driver.vehicle} · {driver.registrationNumber}
          </p>

          <p className="mt-3 text-sm font-semibold text-[#16A34A] tabular-nums">
            {callPhase === 'ringing' ? 'Connecting masked line...' : formatCallDuration(callSeconds)}
          </p>

          <p className="mt-2 text-xs text-[#64748B] bg-[#F7F9FC] border border-[#E5EAF1] rounded-xl px-3 py-2">
            Simulated voice interface ({driver.phoneMasked}). No real phone call is placed.
          </p>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-pressed={muted}
              aria-label={muted ? 'Unmute microphone' : 'Mute microphone'}
              className={`min-h-[48px] min-w-[48px] rounded-2xl border flex items-center justify-center transition-colors ${
                muted
                  ? 'bg-[#14213D] text-white border-[#14213D]'
                  : 'bg-[#F7F9FC] text-[#172033] border-[#E5EAF1] hover:bg-[#E5EAF1]/60'
              }`}
            >
              {muted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={() => setCallModalOpen(false)}
              aria-label="End simulated call"
              className="min-h-[52px] px-6 rounded-2xl bg-[#DC2626] text-white font-semibold text-sm inline-flex items-center gap-2 hover:bg-[#B91C1C] transition-colors"
            >
              <PhoneOff className="w-4 h-4" />
              <span>End Call</span>
            </button>

            <button
              type="button"
              onClick={() => setSpeaker((s) => !s)}
              aria-pressed={speaker}
              aria-label={speaker ? 'Disable speaker' : 'Enable speaker'}
              className={`min-h-[48px] min-w-[48px] rounded-2xl border flex items-center justify-center transition-colors ${
                speaker
                  ? 'bg-[#14213D] text-white border-[#14213D]'
                  : 'bg-[#F7F9FC] text-[#172033] border-[#E5EAF1] hover:bg-[#E5EAF1]/60'
              }`}
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </ConfirmationModal>

      {/* Cancel Ride Confirmation Dialog */}
      <ConfirmationModal
        open={cancelModalOpen}
        title="Cancel this ride?"
        onClose={() => setCancelModalOpen(false)}
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 bg-[#FEF2F2] border border-[#FECACA] rounded-2xl p-3.5 text-sm text-[#991B1B]">
            <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <p>Are you sure you want to cancel this ride? {driver.name} is already heading to your pickup point.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <Button
              variant="outline"
              size="lg"
              fullWidth
              onClick={() => setCancelModalOpen(false)}
            >
              Keep Ride
            </Button>
            <Button
              variant="danger"
              size="lg"
              fullWidth
              onClick={handleConfirmCancel}
            >
              Confirm Cancellation
            </Button>
          </div>
        </div>
      </ConfirmationModal>
    </AppShell>
  );
};
