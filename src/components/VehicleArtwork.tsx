import React from 'react';
import { VehicleId } from '../types';

export const SkyppyLogoMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="40" height="40" rx="12" fill="#14213D" />
    <path
      d="M11 25.5C13.5 18.5 18.5 14 28.5 12.5C25.5 16.5 23.5 20.5 21.5 26.5L17.5 22.5L11 25.5Z"
      fill="#38BDF8"
    />
    <circle cx="28.5" cy="12.5" r="2.5" fill="#FF8A3D" />
  </svg>
);

export const VehicleIllustration: React.FC<{
  type: VehicleId;
  selected?: boolean;
  className?: string;
}> = ({ type, selected = false, className = 'w-16 h-12' }) => {
  if (type === 'bike') {
    return (
      <svg
        viewBox="0 0 88 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <ellipse cx="44" cy="49" rx="30" ry="3.5" fill={selected ? '#BAE6FD' : '#E5EAF1'} />
        {/* Wheels */}
        <circle cx="22" cy="39" r="9" stroke="#14213D" strokeWidth="3.2" fill="#FFFFFF" />
        <circle cx="22" cy="39" r="3.2" fill="#38BDF8" />
        <circle cx="65" cy="39" r="9" stroke="#14213D" strokeWidth="3.2" fill="#FFFFFF" />
        <circle cx="65" cy="39" r="3.2" fill="#38BDF8" />
        {/* Frame & Body */}
        <path
          d="M22 39L34 26H48L57 18H63"
          stroke="#14213D"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M31 24C34 21 43 21 48 25L58 34H37L31 24Z"
          fill="#FF8A3D"
          stroke="#14213D"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Seat & Handlebar */}
        <path d="M32 23H44" stroke="#14213D" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M56 17L65 39" stroke="#14213D" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="64" cy="21" r="2.5" fill="#38BDF8" />
      </svg>
    );
  }

  if (type === 'auto') {
    return (
      <svg
        viewBox="0 0 88 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <ellipse cx="44" cy="49" rx="32" ry="3.5" fill={selected ? '#BAE6FD' : '#E5EAF1'} />
        {/* Cabin Canopy */}
        <path
          d="M21 38V21C21 15.5 25.5 11 31 11H52C56.5 11 60.5 13.8 62.2 18L68 31V38H21Z"
          fill="#14213D"
        />
        {/* Yellow/Orange signature strip & Lower body */}
        <path
          d="M19 30H69C70.6 30 72 31.4 72 33V39C72 40.6 70.6 42 69 42H19C17.4 42 16 40.6 16 39V33C16 31.4 17.4 30 19 30Z"
          fill="#FF8A3D"
          stroke="#14213D"
          strokeWidth="2.2"
        />
        {/* Passenger Window */}
        <path
          d="M26 16H47V27H26V16Z"
          rx="3"
          fill="#E0F2FE"
        />
        {/* Front Windshield */}
        <path
          d="M52 16H57.5L62.5 27H52V16Z"
          fill="#BAE6FD"
        />
        {/* Wheels */}
        <circle cx="27" cy="42" r="7" fill="#FFFFFF" stroke="#14213D" strokeWidth="3.2" />
        <circle cx="27" cy="42" r="2.5" fill="#38BDF8" />
        <circle cx="62" cy="42" r="7" fill="#FFFFFF" stroke="#14213D" strokeWidth="3.2" />
        <circle cx="62" cy="42" r="2.5" fill="#38BDF8" />
        {/* Headlight */}
        <circle cx="70" cy="34" r="2" fill="#FEF08A" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 88 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="44" cy="49" rx="35" ry="3.5" fill={selected ? '#BAE6FD' : '#E5EAF1'} />
      {/* Car Body */}
      <path
        d="M14 35C14 31.5 16.5 28.8 20 28L27 17.5C28.8 14.8 31.8 13.5 35 13.5H54.5C57.8 13.5 60.8 15.2 62.5 18L69 27.5L73.5 29C75.5 29.7 77 31.6 77 33.8V39C77 40.7 75.7 42 74 42H16.5C15.1 42 14 40.9 14 39.5V35Z"
        fill="#FFFFFF"
        stroke="#14213D"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Roof & Windows */}
      <path
        d="M30.5 17.5H54L60.5 26.5H24.5L30.5 17.5Z"
        fill="#E0F2FE"
        stroke="#14213D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="43" y1="17.5" x2="43" y2="26.5" stroke="#14213D" strokeWidth="2" />
      {/* Accent Stripe */}
      <path d="M18 33.5H72" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
      {/* Wheels */}
      <circle cx="27" cy="42" r="7" fill="#FFFFFF" stroke="#14213D" strokeWidth="3.2" />
      <circle cx="27" cy="42" r="2.6" fill="#14213D" />
      <circle cx="63" cy="42" r="7" fill="#FFFFFF" stroke="#14213D" strokeWidth="3.2" />
      <circle cx="63" cy="42" r="2.6" fill="#14213D" />
      {/* Headlight */}
      <rect x="72" y="31" width="3.5" height="3" rx="1" fill="#FF8A3D" />
    </svg>
  );
};
