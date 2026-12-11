import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpDown, Clock, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Button } from '../components/Button';
import { LocationInput } from '../components/LocationInput';
import { MapIllustration } from '../components/MapIllustration';
import { useBooking } from '../hooks/useBooking';

export const LocationSelection: React.FC = () => {
  const navigate = useNavigate();
  const { state, locations, setPickup, setDestination, swapLocations, confirmLocations } =
    useBooking();

  const [pickupError, setPickupError] = useState<string | null>(null);
  const [destinationError, setDestinationError] = useState<string | null>(null);
  const [activeField, setActiveField] = useState<'pickup' | 'destination'>('destination');

  const recentLocations = locations.filter(
    (loc) => loc.category === 'recent' || loc.category === 'popular'
  );

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const p = state.pickup.trim();
    const d = state.destination.trim();

    let invalid = false;
    if (!p) {
      setPickupError('Pickup address is required.');
      invalid = true;
    } else {
      setPickupError(null);
    }

    if (!d) {
      setDestinationError('Destination address is required.');
      invalid = true;
    } else if (p && p.toLowerCase() === d.toLowerCase()) {
      setDestinationError('Pickup and destination cannot be the same.');
      invalid = true;
    } else {
      setDestinationError(null);
    }

    if (invalid) return;

    confirmLocations(p, d);
    navigate('/vehicles');
  };

  return (
    <AppShell hideBottomNav>
      {/* Top Subpage Header */}
      <div className="flex items-center gap-3 mb-5">
        <button
          type="button"
          onClick={() => navigate('/')}
          aria-label="Back to home"
          className="min-h-[44px] min-w-[44px] rounded-xl bg-white border border-[#E5EAF1] flex items-center justify-center text-[#14213D] hover:bg-[#F7F9FC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-[#14213D]">
            Select route
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Verify your pickup and destination on the map
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Map Column */}
        <div className="lg:col-span-7 lg:order-2">
          <MapIllustration
            pickup={state.pickup || 'Whitefield, Bengaluru'}
            destination={state.destination || 'MG Road, Bengaluru'}
            distanceKm={state.distanceKm}
            estimatedMinutes={state.estimatedMinutes}
            className="h-60 sm:h-72 lg:h-[420px]"
          />
        </div>

        {/* Inputs + Recent List Column */}
        <div className="lg:col-span-5 lg:order-1 space-y-5">
          <form
            onSubmit={handleConfirm}
            noValidate
            className="bg-white rounded-2xl border border-[#E5EAF1] p-5 shadow-xs space-y-3"
          >
            <div onFocus={() => setActiveField('pickup')}>
              <LocationInput
                label="Pickup address"
                value={state.pickup}
                placeholder="Enter pickup location"
                variant="pickup"
                suggestions={locations}
                error={pickupError}
                onChange={(val) => {
                  setPickup(val);
                  if (pickupError) setPickupError(null);
                }}
              />
            </div>

            <div className="flex items-center justify-between pt-0.5">
              <span className="text-xs text-[#64748B] tabular-nums">
                Est. route: {state.distanceKm.toFixed(1)} km · {state.estimatedMinutes} mins
              </span>
              <button
                type="button"
                onClick={() => {
                  swapLocations();
                  setPickupError(null);
                  setDestinationError(null);
                }}
                aria-label="Swap pickup and destination locations"
                className="min-h-[40px] px-3 rounded-xl bg-[#F7F9FC] border border-[#E5EAF1] text-xs font-semibold text-[#14213D] hover:border-[#38BDF8] inline-flex items-center gap-1.5 transition-colors"
              >
                <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
                Swap
              </button>
            </div>

            <div onFocus={() => setActiveField('destination')}>
              <LocationInput
                label="Destination address"
                value={state.destination}
                placeholder="Where are you going?"
                variant="destination"
                suggestions={locations}
                error={destinationError}
                onChange={(val) => {
                  setDestination(val);
                  if (destinationError) setDestinationError(null);
                }}
              />
            </div>

            <div className="hidden lg:block pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                iconRight={<ArrowRight className="w-5 h-5" />}
              >
                Confirm locations
              </Button>
            </div>
          </form>

          {/* Recent & Quick Locations */}
          <section
            aria-labelledby="quick-locations-heading"
            className="bg-white rounded-2xl border border-[#E5EAF1] p-4 sm:p-5"
          >
            <div className="flex items-center justify-between mb-2">
              <h2
                id="quick-locations-heading"
                className="font-display text-sm font-bold text-[#172033] flex items-center gap-2"
              >
                <Clock className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                Recent & popular spots
              </h2>
              <span className="text-xs text-[#64748B]">
                Sets {activeField === 'pickup' ? 'pickup' : 'destination'}
              </span>
            </div>

            <ul className="divide-y divide-[#E5EAF1]">
              {recentLocations.map((loc) => (
                <li key={loc.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (activeField === 'pickup') {
                        setPickup(loc.fullAddress);
                        setPickupError(null);
                      } else {
                        setDestination(loc.fullAddress);
                        setDestinationError(null);
                      }
                    }}
                    className="w-full text-left py-2.5 px-2 -mx-2 rounded-xl hover:bg-[#F7F9FC] transition-colors flex items-center gap-3 min-h-[48px]"
                  >
                    <MapPin className="w-4 h-4 text-[#64748B] shrink-0" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-[#172033] truncate">{loc.fullAddress}</p>
                      <p className="text-xs text-[#64748B] truncate">{loc.area}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* Mobile Sticky Bottom CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E5EAF1] p-4 pb-safe">
        <Button
          type="button"
          variant="primary"
          size="lg"
          fullWidth
          onClick={handleConfirm}
          iconRight={<ArrowRight className="w-5 h-5" />}
        >
          Confirm locations
        </Button>
      </div>
    </AppShell>
  );
};
