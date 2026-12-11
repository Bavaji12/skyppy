import React, { useState } from 'react';
import { BadgeCheck, Clock, Shield, Star } from 'lucide-react';
import { DriverInfo } from '../types';

interface DriverDetailsProps {
  driver: DriverInfo;
  liveEtaMinutes: number;
}

export const DriverDetails: React.FC<DriverDetailsProps> = ({ driver, liveEtaMinutes }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      aria-label="Assigned driver details"
      className="bg-white rounded-2xl border border-[#E5EAF1] p-5 shadow-xs"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          {!imgError ? (
            <img
              src={driver.avatarUrl}
              alt={`${driver.name} driver portrait`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border border-[#E5EAF1] shrink-0"
            />
          ) : (
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#14213D] text-white font-display font-bold text-lg flex items-center justify-center shrink-0">
              RK
            </div>
          )}

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h2 className="font-display text-lg font-bold text-[#172033] truncate">
                {driver.name}
              </h2>
              {driver.verified && (
                <BadgeCheck
                  className="w-5 h-5 text-[#38BDF8] shrink-0"
                  aria-label="Verified driver"
                />
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-1 text-xs text-[#64748B]">
              <span className="inline-flex items-center gap-1 font-semibold text-[#172033] tabular-nums">
                <Star className="w-3.5 h-3.5 text-[#FF8A3D] fill-[#FF8A3D]" aria-hidden="true" />
                {driver.rating.toFixed(1)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{driver.totalTrips.toLocaleString()} trips</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#16A34A] font-medium inline-flex items-center gap-1">
                <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                Verified Partner
              </span>
            </div>
          </div>
        </div>

        <div className="text-right shrink-0 bg-[#F0F9FF] border border-[#BAE6FD] rounded-xl px-3 py-2">
          <p className="text-[11px] font-medium text-[#64748B] flex items-center justify-end gap-1">
            <Clock className="w-3 h-3 text-[#14213D]" aria-hidden="true" />
            ETA
          </p>
          <p className="font-display text-base font-bold text-[#14213D] tabular-nums">
            {liveEtaMinutes} {liveEtaMinutes === 1 ? 'min' : 'minutes'}
          </p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-[#E5EAF1] grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-[#64748B]">Vehicle</p>
          <p className="text-sm font-semibold text-[#172033] mt-0.5">{driver.vehicle}</p>
        </div>
        <div className="text-right sm:text-left">
          <p className="text-xs text-[#64748B]">Registration number</p>
          <p className="font-mono text-sm font-semibold text-[#14213D] mt-0.5 tracking-wide">
            {driver.registrationNumber}
          </p>
        </div>
      </div>
    </section>
  );
};
