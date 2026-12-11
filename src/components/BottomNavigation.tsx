import React from 'react';
import { Clock, Home, Tag, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const tabs = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Activity', to: '/activity', icon: Clock },
  { label: 'Offers', to: '/offers', icon: Tag },
  { label: 'Profile', to: '/profile', icon: User },
];

export const BottomNavigation: React.FC = () => {
  return (
    <nav
      aria-label="Bottom navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E5EAF1] pb-safe"
    >
      <div className="grid grid-cols-4 h-16 items-center max-w-lg mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center min-h-[44px] py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                  isActive ? 'text-[#14213D]' : 'text-[#64748B] hover:text-[#172033]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`px-3 py-1 rounded-full transition-colors ${
                      isActive ? 'bg-[#38BDF8]/20 text-[#14213D]' : ''
                    }`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 2} />
                  </span>
                  <span className={`text-[11px] mt-0.5 ${isActive ? 'font-semibold' : 'font-medium'}`}>
                    {tab.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
