import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpDown,
  Clock,
  Compass,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Button } from '../components/Button';
import { LocationInput } from '../components/LocationInput';
import { MapIllustration } from '../components/MapIllustration';
import { ServiceCard } from '../components/ServiceCard';
import { useBooking } from '../hooks/useBooking';
import { ServiceType } from '../types';

const services: Array<{ id: ServiceType; label: string; subtitle: string; comingSoon?: boolean }> = [
  { id: 'ride', label: 'Ride', subtitle: 'Bike, Auto & Cab' },
  { id: 'courier', label: 'Courier', subtitle: 'City parcel drop', comingSoon: true },
  { id: 'food', label: 'Food', subtitle: 'Express meals', comingSoon: true },
  { id: 'medicine', label: 'Medicine', subtitle: '24/7 pharmacy', comingSoon: true },
];

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { state, locations, setPickup, setDestination, swapLocations, setService, confirmLocations } =
    useBooking();

  const [comingSoonClicked, setComingSoonClicked] = useState<ServiceType | null>(null);
  const [pickupError, setPickupError] = useState<string | null>(null);
  const [destinationError, setDestinationError] = useState<string | null>(null);

  const recentDestinations = locations.filter((l) => l.category === 'recent');
  const popularDestinations = locations.filter((l) => l.category === 'popular');

  const handleServiceSelect = (id: ServiceType) => {
    if (id === 'ride') {
      setService('ride');
      setComingSoonClicked(null);
    } else {
      setComingSoonClicked(id);
    }
  };

  const handleFindRide = (e: React.FormEvent) => {
    e.preventDefault();
    const p = state.pickup.trim();
    const d = state.destination.trim();

    let hasError = false;
    if (!p) {
      setPickupError('Please enter a pickup location.');
      hasError = true;
    } else {
      setPickupError(null);
    }

    if (!d) {
      setDestinationError('Please enter your destination.');
      hasError = true;
    } else if (p && p.toLowerCase() === d.toLowerCase()) {
      setDestinationError('Destination must be different from pickup.');
      hasError = true;
    } else {
      setDestinationError(null);
    }

    if (hasError) return;

    confirmLocations(p, d);
    navigate('/locations');
  };

  const handleQuickDestination = (fullAddress: string) => {
    setDestination(fullAddress);
    setDestinationError(null);
  };

  return (
    <AppShell>
      {/* Greeting Header */}
      <section className="mb-6">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#14213D]">
          Good morning!
        </h1>
        <p className="text-sm sm:text-base text-[#64748B] mt-1">
          Where would you like to go today?
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Booking Card + Service Selection */}
        <div className="lg:col-span-7 space-y-6">
          <section
            aria-labelledby="booking-card-title"
            className="bg-white rounded-3xl border border-[#E5EAF1] p-5 sm:p-6 shadow-xs"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 id="booking-card-title" className="font-display text-lg sm:text-xl font-bold text-[#172033]">
                Where to?
              </h2>
              <span className="text-xs font-medium text-[#64748B] tabular-nums">
                {state.distanceKm.toFixed(1)} km · {state.estimatedMinutes} min est.
              </span>
            </div>

            <form onSubmit={handleFindRide} noValidate className="space-y-3">
              <div className="relative space-y-3">
                <LocationInput
                  label="Pickup location"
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

                <div className="flex justify-end -my-1.5 relative z-10 pr-2">
                  <button
                    type="button"
                    onClick={() => {
                      swapLocations();
                      setPickupError(null);
                      setDestinationError(null);
                    }}
                    aria-label="Swap pickup and destination"
                    className="min-h-[40px] min-w-[40px] px-3 rounded-xl bg-white border border-[#E5EAF1] shadow-xs text-[#14213D] hover:border-[#38BDF8] hover:bg-[#F7F9FC] transition-colors inline-flex items-center gap-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Swap</span>
                  </button>
                </div>

                <LocationInput
                  label="Destination"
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

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  iconRight={<ArrowRight className="w-5 h-5" />}
                >
                  Find a Ride
                </Button>
              </div>
            </form>
          </section>

          {/* Service Options */}
          <section aria-labelledby="services-heading">
            <div className="flex items-center justify-between mb-3">
              <h2 id="services-heading" className="font-display text-base font-bold text-[#172033]">
                Services
              </h2>
              <span className="text-xs text-[#64748B]">Select Ride to continue</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {services.map((srv) => (
                <ServiceCard
                  key={srv.id}
                  id={srv.id}
                  label={srv.label}
                  subtitle={srv.subtitle}
                  selected={state.selectedService === srv.id}
                  comingSoon={srv.comingSoon}
                  showComingSoonNotice={comingSoonClicked === srv.id}
                  onSelect={handleServiceSelect}
                />
              ))}
            </div>

            {comingSoonClicked && (
              <div
                role="status"
                className="mt-3 p-3.5 rounded-2xl bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-between gap-3 text-xs sm:text-sm text-[#9A3412]"
              >
                <span>
                  <strong className="font-semibold capitalize">{comingSoonClicked}</strong> is Coming Soon to
                  Bengaluru. Ride bookings are live right now!
                </span>
                <button
                  type="button"
                  onClick={() => setComingSoonClicked(null)}
                  className="font-semibold text-[#14213D] hover:underline shrink-0"
                >
                  Dismiss
                </button>
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Route Map Preview + Recent & Popular Destinations */}
        <div className="lg:col-span-5 space-y-6">
          <div className="hidden sm:block">
            <MapIllustration
              pickup={state.pickup || 'Whitefield, Bengaluru'}
              destination={state.destination || 'MG Road, Bengaluru'}
              distanceKm={state.distanceKm}
              estimatedMinutes={state.estimatedMinutes}
              className="h-60"
            />
          </div>

          {/* Recent Destinations */}
          <section
            aria-labelledby="recent-heading"
            className="bg-white rounded-2xl border border-[#E5EAF1] p-4 sm:p-5"
          >
            <h2 id="recent-heading" className="font-display text-sm font-bold text-[#172033] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
              Recent destinations
            </h2>
            <ul className="mt-3 divide-y divide-[#E5EAF1]">
              {recentDestinations.map((loc) => {
                const isSelected = state.destination.toLowerCase() === loc.fullAddress.toLowerCase();
                return (
                  <li key={loc.id}>
                    <button
                      type="button"
                      onClick={() => handleQuickDestination(loc.fullAddress)}
                      className={`w-full text-left py-3 px-2 -mx-2 rounded-xl flex items-center justify-between gap-3 transition-colors min-h-[52px] ${
                        isSelected ? 'bg-[#F0F9FF]' : 'hover:bg-[#F7F9FC]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-xl bg-[#F7F9FC] border border-[#E5EAF1] flex items-center justify-center shrink-0">
                          <MapPin className="w-4 h-4 text-[#14213D]" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#172033] truncate">{loc.name}</p>
                          <p className="text-xs text-[#64748B] truncate">{loc.area}</p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[#14213D] shrink-0">
                        {isSelected ? 'Selected' : 'Set drop'}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Popular Destinations */}
          <section
            aria-labelledby="popular-heading"
            className="bg-white rounded-2xl border border-[#E5EAF1] p-4 sm:p-5"
          >
            <h2 id="popular-heading" className="font-display text-sm font-bold text-[#172033] flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#FF8A3D]" aria-hidden="true" />
              Popular destinations
            </h2>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
              {popularDestinations.map((loc) => {
                const isSelected = state.destination.toLowerCase() === loc.fullAddress.toLowerCase();
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => handleQuickDestination(loc.fullAddress)}
                    className={`w-full text-left p-3 rounded-xl border transition-colors flex items-center justify-between gap-2 min-h-[52px] ${
                      isSelected
                        ? 'border-[#38BDF8] bg-[#F0F9FF]'
                        : 'border-[#E5EAF1] bg-[#F7F9FC]/60 hover:bg-[#F7F9FC] hover:border-[#CBD5E1]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#172033] truncate">{loc.name}</p>
                      <p className="text-xs text-[#64748B] truncate">{loc.area}</p>
                    </div>
                    <Sparkles className="w-4 h-4 text-[#FF8A3D] shrink-0 opacity-75" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
};
