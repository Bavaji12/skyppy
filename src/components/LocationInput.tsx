import React, { useId, useState } from 'react';
import { MapPin, Navigation, X } from 'lucide-react';
import { LocationPoint } from '../types';

interface LocationInputProps {
  label: string;
  value: string;
  placeholder: string;
  variant: 'pickup' | 'destination';
  suggestions: LocationPoint[];
  error?: string | null;
  onChange: (value: string) => void;
  onSelectSuggestion?: (location: LocationPoint) => void;
}

export const LocationInput: React.FC<LocationInputProps> = ({
  label,
  value,
  placeholder,
  variant,
  suggestions,
  error,
  onChange,
  onSelectSuggestion,
}) => {
  const inputId = useId();
  const [focused, setFocused] = useState(false);

  const filtered = suggestions
    .filter((loc) => {
      const q = value.trim().toLowerCase();
      if (!q) return true;
      return (
        loc.name.toLowerCase().includes(q) ||
        loc.area.toLowerCase().includes(q) ||
        loc.fullAddress.toLowerCase().includes(q)
      );
    })
    .slice(0, 5);

  const showDropdown = focused && filtered.length > 0;

  return (
    <div className="relative">
      <label
        htmlFor={inputId}
        className="block text-xs font-semibold text-[#64748B] mb-1.5"
      >
        {label}
      </label>

      <div
        className={`flex items-center gap-3 bg-[#F7F9FC] rounded-xl px-3.5 min-h-[48px] border transition-colors ${
          error
            ? 'border-[#DC2626] bg-red-50/40'
            : focused
              ? 'border-[#38BDF8] bg-white ring-2 ring-[#38BDF8]/20'
              : 'border-[#E5EAF1] hover:border-[#CBD5E1]'
        }`}
      >
        <span className="shrink-0 flex items-center justify-center" aria-hidden="true">
          {variant === 'pickup' ? (
            <span className="w-6 h-6 rounded-lg bg-[#38BDF8]/20 text-[#14213D] flex items-center justify-center">
              <Navigation className="w-3.5 h-3.5" />
            </span>
          ) : (
            <span className="w-6 h-6 rounded-lg bg-[#FF8A3D]/20 text-[#14213D] flex items-center justify-center">
              <MapPin className="w-3.5 h-3.5" />
            </span>
          )}
        </span>

        <input
          id={inputId}
          type="text"
          value={value}
          placeholder={placeholder}
          autoComplete="off"
          onFocus={() => setFocused(true)}
          onBlur={() => {
            window.setTimeout(() => setFocused(false), 160);
          }}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          className="w-full bg-transparent text-sm font-medium text-[#172033] placeholder:text-[#64748B]/70 focus:outline-none py-2.5"
        />

        {value.length > 0 && (
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onChange('')}
            aria-label={`Clear ${label.toLowerCase()}`}
            className="min-h-[36px] min-w-[36px] -mr-1.5 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#172033] hover:bg-[#E5EAF1]/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-[#DC2626] mt-1.5">
          {error}
        </p>
      )}

      {showDropdown && (
        <ul
          role="listbox"
          aria-label={`${label} suggestions`}
          className="absolute left-0 right-0 mt-1.5 bg-white border border-[#E5EAF1] rounded-2xl shadow-lg shadow-[#14213D]/10 z-30 overflow-hidden divide-y divide-[#E5EAF1]"
        >
          {filtered.map((loc) => (
            <li key={loc.id}>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  onChange(loc.fullAddress);
                  onSelectSuggestion?.(loc);
                  setFocused(false);
                }}
                className="w-full text-left px-3.5 py-3 hover:bg-[#F7F9FC] transition-colors flex items-center gap-3 min-h-[48px]"
              >
                <MapPin className="w-4 h-4 text-[#64748B] shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#172033] truncate">{loc.fullAddress}</p>
                  <p className="text-xs text-[#64748B] truncate">{loc.area}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
