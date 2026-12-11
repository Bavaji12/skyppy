import React from 'react';
import { Clock, Home, MapPin, Tag, User } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { SkyppyLogoMark } from './VehicleArtwork';
import { useBooking } from '../hooks/useBooking';

const navItems = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Activity', to: '/activity', icon: Clock },
  { label: 'Offers', to: '/offers', icon: Tag },
  { label: 'Profile', to: '/profile', icon: User },
];

export const Sidebar: React.FC = () => {
  const { state } = useBooking();
  const navigate = useNavigate();

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-white border-r border-[#E5EAF1] min-h-screen sticky top-0 h-screen justify-between p-5">
      <div>
        <NavLink
          to="/"
          className="flex items-center gap-3 px-2 py-1.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
        >
          <SkyppyLogoMark className="w-9 h-9 shrink-0" />
          <div>
            <span className="font-display text-xl font-bold tracking-tight text-[#14213D] block leading-none">
              Skyppy
            </span>
            <span className="text-xs text-[#64748B] mt-1 block">Your journey, our priority.</span>
          </div>
        </NavLink>

        <nav className="mt-8 space-y-1.5" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#14213D] text-white'
                      : 'text-[#64748B] hover:text-[#172033] hover:bg-[#F7F9FC]'
                  }`
                }
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3">
        {state.bookingStatus === 'DRIVER_ASSIGNED' && state.driver && (
          <button
            type="button"
            onClick={() => navigate('/driver-assigned')}
            className="w-full text-left p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E5EAF1] hover:border-[#38BDF8] transition-colors"
          >
            <p className="text-xs font-semibold text-[#16A34A]">Ride in progress</p>
            <p className="text-sm font-semibold text-[#172033] mt-1 truncate">
              {state.driver.name} · {state.driver.etaMinutes} min
            </p>
            <p className="text-xs text-[#64748B] mt-0.5 truncate">{state.destination}</p>
          </button>
        )}

        <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#E5EAF1]">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#14213D]">
            <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Active City</span>
          </div>
          <p className="text-xs text-[#64748B] mt-1">Bengaluru · Instant local matching</p>
        </div>
      </div>
    </aside>
  );
};
