import React from 'react';

export type ButtonVariant = 'primary' | 'navy' | 'secondary' | 'outline' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#FF8A3D] text-[#14213D] hover:bg-[#F57928] active:bg-[#E86D1E] shadow-sm shadow-[#FF8A3D]/25 font-semibold',
  navy:
    'bg-[#14213D] text-white hover:bg-[#1E3158] active:bg-[#0F182E] shadow-sm shadow-[#14213D]/15 font-semibold',
  secondary:
    'bg-[#38BDF8]/15 text-[#14213D] hover:bg-[#38BDF8]/25 active:bg-[#38BDF8]/30 font-semibold',
  outline:
    'bg-white text-[#172033] border border-[#E5EAF1] hover:bg-[#F7F9FC] hover:border-[#CBD5E1] font-medium',
  danger:
    'bg-[#DC2626] text-white hover:bg-[#B91C1C] active:bg-[#991B1B] font-semibold',
  ghost:
    'bg-transparent text-[#64748B] hover:text-[#172033] hover:bg-[#E5EAF1]/60 font-medium',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-xs rounded-xl gap-1.5',
  md: 'min-h-[44px] px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'min-h-[50px] px-6 py-3 text-base rounded-2xl gap-2.5',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  iconLeft,
  iconRight,
  className = '',
  children,
  type = 'button',
  ...props
}) => {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 transition-all duration-150 ease-out active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {iconLeft && <span className="shrink-0 inline-flex items-center">{iconLeft}</span>}
      <span>{children}</span>
      {iconRight && <span className="shrink-0 inline-flex items-center">{iconRight}</span>}
    </button>
  );
};
