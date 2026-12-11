import React from 'react';
import { Check, Clock, Users } from 'lucide-react';
import { VehicleOption } from '../types';
import { VehicleIllustration } from './VehicleArtwork';

interface VehicleCardProps {
  vehicle: VehicleOption;
  fare: number;
  selected: boolean;
  onSelect: (vehicleId: VehicleOption['id']) => void;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  fare,
  selected,
  onSelect,
}) => {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={() => onSelect(vehicle.id)}
      className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
        selected
          ? 'bg-[#F0F9FF] border-[#14213D] ring-1 ring-[#14213D] shadow-sm shadow-[#14213D]/10'
          : 'bg-white border-[#E5EAF1] hover:border-[#38BDF8] hover:bg-[#F7F9FC]/60'
      }`}
    >
      <div className="flex items-center gap-3.5 sm:gap-4">
        <div
          className={`w-20 h-14 sm:w-24 sm:h-16 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
            selected ? 'bg-white border border-[#38BDF8]/40' : 'bg-[#F7F9FC]'
          }`}
        >
          <VehicleIllustration
            type={vehicle.iconKey}
            selected={selected}
            className="w-16 h-11 sm:w-20 sm:h-13"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-display text-base sm:text-lg font-bold text-[#172033]">
              {vehicle.name}
            </h3>
            <span className="text-xs font-medium text-[#64748B] truncate">
              · {vehicle.badgeText}
            </span>
          </div>

          <p className="text-sm text-[#64748B] mt-0.5 line-clamp-1">{vehicle.description}</p>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs font-medium text-[#172033] tabular-nums">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
              {vehicle.arrivalMinutes} mins away
            </span>
            <span aria-hidden="true" className="text-[#CBD5E1]">
              ·
            </span>
            <span className="inline-flex items-center gap-1 text-[#64748B]">
              <Users className="w-3.5 h-3.5" aria-hidden="true" />
              {vehicle.capacityLabel}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-end justify-between self-stretch shrink-0 pl-2">
          <div className="text-right">
            <p className="font-display text-lg sm:text-xl font-bold text-[#14213D] tabular-nums">
              ₹{fare}
            </p>
            <p className="text-[11px] text-[#64748B]">Est. fare</p>
          </div>

          <span
            aria-hidden="true"
            className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${
              selected
                ? 'bg-[#14213D] border-[#14213D] text-white'
                : 'bg-white border-[#CBD5E1] text-transparent'
            }`}
          >
            <Check className="w-3.5 h-3.5" strokeWidth={3} />
          </span>
        </div>
      </div>
    </button>
  );
};
