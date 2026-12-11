import React from 'react';
import { VehicleId } from '../types';
import { VehicleIllustration } from './VehicleArtwork';

interface LoadingAnimationProps {
  vehicleType: VehicleId;
  progress: number;
}

export const LoadingAnimation: React.FC<LoadingAnimationProps> = ({ vehicleType, progress }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-44 h-44 flex items-center justify-center" aria-hidden="true">
        <span className="absolute inset-0 rounded-full border-2 border-[#38BDF8]/35 animate-skyppy-radar" />
        <span className="absolute inset-3 rounded-full border-2 border-[#38BDF8]/30 animate-skyppy-radar-delayed" />
        <span className="absolute inset-6 rounded-full bg-[#F0F9FF] border border-[#BAE6FD]" />
        <div className="relative z-10 flex items-center justify-center">
          <VehicleIllustration type={vehicleType} selected className="w-24 h-16" />
        </div>
      </div>

      <div className="w-full max-w-xs mt-5">
        <div
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Searching for nearby drivers"
          className="h-2 w-full bg-[#E5EAF1] rounded-full overflow-hidden"
        >
          <div
            className="h-full bg-[#38BDF8] rounded-full transition-all duration-300 ease-out"
            style={{ width: `${Math.min(100, Math.max(6, progress))}%` }}
          />
        </div>
        <p className="text-xs text-[#64748B] text-center mt-2 tabular-nums">
          Scanning nearby {vehicleType} partners · {Math.round(progress)}%
        </p>
      </div>
    </div>
  );
};
