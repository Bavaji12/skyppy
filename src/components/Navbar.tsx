import React, { useEffect, useRef, useState } from 'react';
import { Bell, CheckCircle2, Tag, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { SkyppyLogoMark } from './VehicleArtwork';
import { useBooking } from '../hooks/useBooking';

const USER_AVATAR = '/src/assets/images/user_avatar_1797001864628.jpg';

export const Navbar: React.FC = () => {
  const { state } = useBooking();
  const navigate = useNavigate();
  const [notifOpen, setNotifOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setNotifOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setNotifOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const notifications = [
    ...(state.bookingStatus === 'DRIVER_ASSIGNED' && state.driver
      ? [
          {
            id: 'active-ride',
            title: `${state.driver.name} is arriving in ${state.driver.etaMinutes} mins`,
            detail: `${state.driver.vehicle} · ${state.driver.registrationNumber}`,
            actionLabel: 'Track ride',
            to: '/driver-assigned',
            icon: <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />,
          },
        ]
      : []),
    {
      id: 'promo-1',
      title: 'Save ₹25 on your Bengaluru commute',
      detail: 'Use code SKYPPY25 on Auto or Cab rides above ₹100.',
      actionLabel: 'View offers',
      to: '/offers',
      icon: <Tag className="w-4 h-4 text-[#FF8A3D]" />,
    },
  ];

  return (
    <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur-md border-b border-[#E5EAF1]">
      <div className="h-full max-w-6xl mx-auto px-4 lg:px-8 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-lg"
          aria-label="Skyppy Home"
        >
          <SkyppyLogoMark className="w-8 h-8 shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight text-[#14213D] whitespace-nowrap">
            Skyppy
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-2 text-sm text-[#64748B]">
          <span className="font-medium text-[#172033]">Bengaluru Metro Area</span>
          <span aria-hidden="true">·</span>
          <span>Live fare estimates</span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0" ref={popoverRef}>
          {state.bookingStatus === 'DRIVER_ASSIGNED' && (
            <button
              type="button"
              onClick={() => navigate('/driver-assigned')}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#16A34A]/10 text-[#16A34A] text-xs font-semibold hover:bg-[#16A34A]/15 transition-colors whitespace-nowrap"
            >
              <span>Active ride · Track driver</span>
            </button>
          )}

          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Notifications"
              aria-expanded={notifOpen}
              className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-[#14213D] hover:bg-[#F7F9FC] border border-transparent hover:border-[#E5EAF1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <Bell className="w-5 h-5" />
            </button>

            {notifOpen && (
              <div
                role="dialog"
                aria-label="Notifications"
                className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-2xl border border-[#E5EAF1] shadow-lg shadow-[#14213D]/10 p-4 z-50"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#E5EAF1]">
                  <h2 className="font-display text-sm font-semibold text-[#172033]">Updates</h2>
                  <button
                    type="button"
                    onClick={() => setNotifOpen(false)}
                    aria-label="Close notifications"
                    className="p-1.5 rounded-lg text-[#64748B] hover:text-[#172033] hover:bg-[#F7F9FC]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="divide-y divide-[#E5EAF1] mt-1">
                  {notifications.map((item) => (
                    <div key={item.id} className="py-3 flex items-start gap-3">
                      <div className="mt-0.5 shrink-0">{item.icon}</div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-[#172033]">{item.title}</p>
                        <p className="text-xs text-[#64748B] mt-0.5">{item.detail}</p>
                        <button
                          type="button"
                          onClick={() => {
                            setNotifOpen(false);
                            navigate(item.to);
                          }}
                          className="mt-2 text-xs font-semibold text-[#14213D] hover:text-[#FF8A3D] transition-colors"
                        >
                          {item.actionLabel} →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigate('/profile')}
            aria-label="Open user profile"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-[#F7F9FC] p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            {!imgError ? (
              <img
                src={USER_AVATAR}
                alt="Ananya Rao profile avatar"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-8 h-8 rounded-full object-cover border border-[#E5EAF1]"
              />
            ) : (
              <span className="w-8 h-8 rounded-full bg-[#14213D] text-white text-xs font-semibold flex items-center justify-center">
                AR
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
