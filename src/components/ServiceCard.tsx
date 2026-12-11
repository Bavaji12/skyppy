import React from 'react';
import { CarFront, Package, Pill, Utensils } from 'lucide-react';
import { ServiceType } from '../types';

interface ServiceCardProps {
  id: ServiceType;
  label: string;
  subtitle: string;
  selected: boolean;
  comingSoon?: boolean;
  showComingSoonNotice?: boolean;
  onSelect: (id: ServiceType) => void;
}

const iconMap: Record<ServiceType, React.ReactNode> = {
  ride: <CarFront className="w-6 h-6" />,
  courier: <Package className="w-6 h-6" />,
  food: <Utensils className="w-6 h-6" />,
  medicine: <Pill className="w-6 h-6" />,
};

export const ServiceCard: React.FC<ServiceCardProps> = ({
  id,
  label,
  subtitle,
  selected,
  comingSoon = false,
  showComingSoonNotice = false,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      aria-pressed={selected}
      className={`group relative text-left p-3.5 sm:p-4 rounded-2xl border transition-all duration-150 min-h-[92px] flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
        selected && !comingSoon
          ? 'bg-[#14213D] text-white border-[#14213D] shadow-sm shadow-[#14213D]/15'
          : showComingSoonNotice
            ? 'bg-[#FFF7ED] text-[#172033] border-[#FF8A3D]'
            : 'bg-white text-[#172033] border-[#E5EAF1] hover:border-[#38BDF8] hover:bg-[#F7F9FC]'
      }`}
    >
      <div className="flex items-start justify-between gap-2 w-full">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
            selected && !comingSoon
              ? 'bg-[#38BDF8]/20 text-[#38BDF8]'
              : showComingSoonNotice
                ? 'bg-[#FF8A3D]/15 text-[#FF8A3D]'
                : 'bg-[#F7F9FC] text-[#14213D] group-hover:bg-[#38BDF8]/15'
          }`}
        >
          {iconMap[id]}
        </div>
        {comingSoon && showComingSoonNotice && (
          <span className="text-[11px] font-semibold text-[#C2410C] whitespace-nowrap">
            Coming Soon
          </span>
        )}
      </div>

      <div className="mt-3">
        <p className="font-display text-sm font-semibold leading-tight">{label}</p>
        <p
          className={`text-xs mt-0.5 truncate ${
            selected && !comingSoon ? 'text-slate-300' : 'text-[#64748B]'
          }`}
        >
          {comingSoon && showComingSoonNotice ? 'Launching soon in Bengaluru' : subtitle}
        </p>
      </div>
    </button>
  );
};
