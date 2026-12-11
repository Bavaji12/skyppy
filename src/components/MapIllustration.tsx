import React, { useMemo } from 'react';
import { Navigation, MapPin } from 'lucide-react';
import { findLocationPoint } from '../context/BookingContext';

interface MapIllustrationProps {
  pickup: string;
  destination: string;
  distanceKm?: number;
  estimatedMinutes?: number;
  mode?: 'route' | 'tracking';
  driverProgress?: number; // 0 to 1 along approach path toward pickup
  driverEtaMinutes?: number;
  className?: string;
}

function getShortLabel(address: string): string {
  return address.split(',')[0].trim() || address;
}

export const MapIllustration: React.FC<MapIllustrationProps> = ({
  pickup,
  destination,
  distanceKm,
  estimatedMinutes,
  mode = 'route',
  driverProgress = 0.25,
  driverEtaMinutes = 4,
  className = '',
}) => {
  const { pickupCoords, dropCoords, controlPoint, driverStart, driverPos } = useMemo(() => {
    const pLoc = findLocationPoint(pickup);
    const dLoc = findLocationPoint(destination);

    // Map normalized 0..100 coords into SVG 600x340 viewport with safe margins
    const px = pLoc ? 70 + (pLoc.coords.x / 100) * 460 : 455;
    const py = pLoc ? 50 + (pLoc.coords.y / 100) * 230 : 155;

    const dx = dLoc ? 70 + (dLoc.coords.x / 100) * 460 : 210;
    const dy = dLoc ? 50 + (dLoc.coords.y / 100) * 230 : 175;

    const cx = (px + dx) / 2;
    const cy = Math.min(py, dy) - 48;

    // Driver starts slightly offset from pickup and approaches pickup smoothly
    const dsx = Math.min(545, Math.max(55, px + (px > 300 ? 68 : -68)));
    const dsy = Math.min(285, Math.max(45, py - 58));

    const t = Math.max(0, Math.min(1, driverProgress));
    // Smooth quadratic approach toward pickup
    const midX = (dsx + px) / 2 + 22;
    const midY = (dsy + py) / 2 - 14;
    const curX = (1 - t) * (1 - t) * dsx + 2 * (1 - t) * t * midX + t * t * px;
    const curY = (1 - t) * (1 - t) * dsy + 2 * (1 - t) * t * midY + t * t * py;

    return {
      pickupCoords: { x: px, y: py },
      dropCoords: { x: dx, y: dy },
      controlPoint: { x: cx, y: Math.max(36, cy) },
      driverStart: { x: dsx, y: dsy, midX, midY },
      driverPos: { x: curX, y: curY },
    };
  }, [pickup, destination, driverProgress]);

  const routePath = `M ${pickupCoords.x} ${pickupCoords.y} Q ${controlPoint.x} ${controlPoint.y} ${dropCoords.x} ${dropCoords.y}`;
  const driverApproachPath = `M ${driverStart.x} ${driverStart.y} Q ${driverStart.midX} ${driverStart.midY} ${pickupCoords.x} ${pickupCoords.y}`;

  const pickupLabel = getShortLabel(pickup);
  const dropLabel = getShortLabel(destination);

  return (
    <div
      className={`relative rounded-2xl overflow-hidden border border-[#E5EAF1] bg-[#EFF4FA] select-none ${className}`}
      role="img"
      aria-label={`Route map from ${pickupLabel} to ${dropLabel}`}
    >
      <svg
        viewBox="0 0 600 340"
        className="w-full h-full block min-h-[230px] sm:min-h-[270px]"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="cityGrid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#E2E8F0" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Base urban canvas */}
        <rect width="600" height="340" fill="#F1F5F9" />
        <rect width="600" height="340" fill="url(#cityGrid)" />

        {/* City parks & lake landmarks */}
        <path
          d="M 215 130 Q 255 115 282 145 Q 290 185 250 198 Q 210 192 215 130 Z"
          fill="#DCFCE7"
          stroke="#BBF7D0"
          strokeWidth="1.5"
        />
        <text x="247" y="164" textAnchor="middle" fill="#15803D" fontSize="9.5" fontWeight="600">
          Cubbon Park
        </text>

        <path
          d="M 340 92 Q 382 82 396 105 Q 386 128 348 122 Q 332 110 340 92 Z"
          fill="#E0F2FE"
          stroke="#BAE6FD"
          strokeWidth="1.5"
        />
        <text x="366" y="108" textAnchor="middle" fill="#0369A1" fontSize="8.5" fontWeight="600">
          Ulsoor Lake
        </text>

        {/* Major Bengaluru arterial roads */}
        <path
          d="M -10 180 C 120 175 260 165 400 155 C 480 150 545 145 615 142"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M -10 180 C 120 175 260 165 400 155 C 480 150 545 145 615 142"
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        <path
          d="M 155 -10 C 175 95 190 195 235 350"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M 395 -10 C 415 95 430 195 445 350"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M 40 285 Q 290 245 565 275"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* Road subtle labels */}
        <text x="115" y="168" fill="#94A3B8" fontSize="8.5" fontWeight="600">
          MG Road Corridor
        </text>
        <text x="455" y="210" fill="#94A3B8" fontSize="8.5" fontWeight="600">
          Outer Ring Rd
        </text>

        {/* Driver approach path in tracking mode */}
        {mode === 'tracking' && (
          <path
            d={driverApproachPath}
            fill="none"
            stroke="#FF8A3D"
            strokeWidth="3.5"
            strokeDasharray="6 5"
            strokeLinecap="round"
          />
        )}

        {/* Main Trip Route Halo & Dashed Line */}
        <path
          d={routePath}
          fill="none"
          stroke="#14213D"
          strokeOpacity="0.14"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d={routePath}
          fill="none"
          stroke="#14213D"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d={routePath}
          fill="none"
          stroke="#38BDF8"
          strokeWidth="3.5"
          strokeDasharray="8 8"
          strokeLinecap="round"
          className="animate-route-dash"
        />

        {/* Pickup Marker */}
        <g transform={`translate(${pickupCoords.x}, ${pickupCoords.y})`}>
          <circle r="15" fill="#38BDF8" fillOpacity="0.22" />
          <circle r="8" fill="#14213D" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle r="3" fill="#38BDF8" />
          <g transform="translate(0, -24)">
            <rect
              x="-52"
              y="-14"
              width="104"
              height="22"
              rx="8"
              fill="#FFFFFF"
              stroke="#E5EAF1"
              strokeWidth="1.2"
            />
            <text
              x="0"
              y="0.5"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#14213D"
              fontSize="10.5"
              fontWeight="700"
            >
              {pickupLabel.slice(0, 15)}
            </text>
          </g>
        </g>

        {/* Destination Marker */}
        <g transform={`translate(${dropCoords.x}, ${dropCoords.y})`}>
          <circle r="14" fill="#FF8A3D" fillOpacity="0.22" />
          <circle r="8" fill="#FF8A3D" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle r="2.8" fill="#14213D" />
          <g transform="translate(0, 26)">
            <rect
              x="-54"
              y="-11"
              width="108"
              height="22"
              rx="8"
              fill="#14213D"
            />
            <text
              x="0"
              y="0.5"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#FFFFFF"
              fontSize="10.5"
              fontWeight="700"
            >
              {dropLabel.slice(0, 15)}
            </text>
          </g>
        </g>

        {/* Live Driver Marker (tracking mode) */}
        {mode === 'tracking' && (
          <g transform={`translate(${driverPos.x}, ${driverPos.y})`}>
            <circle r="16" fill="#FF8A3D" fillOpacity="0.25" />
            <rect x="-13" y="-13" width="26" height="26" rx="9" fill="#14213D" stroke="#FFFFFF" strokeWidth="2.5" />
            {/* Mini car icon inside badge */}
            <path
              d="M -6 2 L -4 -3 L 4 -3 L 6 2 Z M -7 2 H 7 V 5 H -7 Z"
              fill="#FF8A3D"
            />
            <circle cx="-4" cy="5.5" r="1.4" fill="#FFFFFF" />
            <circle cx="4" cy="5.5" r="1.4" fill="#FFFFFF" />
          </g>
        )}
      </svg>

      {/* Top-left route metric overlay */}
      <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm border border-[#E5EAF1] rounded-xl px-3 py-2 shadow-xs flex items-center gap-3 text-xs">
        {mode === 'tracking' ? (
          <>
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#14213D]">
              <Navigation className="w-3.5 h-3.5 text-[#FF8A3D]" aria-hidden="true" />
              Driver arriving in {driverEtaMinutes} min
            </span>
          </>
        ) : (
          <>
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#14213D] tabular-nums">
              <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
              {distanceKm ? `${distanceKm.toFixed(1)} km` : '18.5 km'}
            </span>
            {estimatedMinutes && (
              <>
                <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
                <span className="text-[#64748B] font-medium tabular-nums">
                  {estimatedMinutes} mins
                </span>
              </>
            )}
          </>
        )}
      </div>

      {/* Bottom-right legend */}
      <div className="hidden sm:flex absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm border border-[#E5EAF1] rounded-xl px-3 py-1.5 items-center gap-3 text-[11px] font-medium text-[#64748B]">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#14213D] ring-2 ring-[#38BDF8]" />
          Pickup
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF8A3D]" />
          Drop
        </span>
        {mode === 'tracking' && (
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#14213D]" />
            Driver
          </span>
        )}
      </div>
    </div>
  );
};
