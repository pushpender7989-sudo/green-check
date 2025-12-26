
import React from 'react';
import { AuthenticityLevel } from '../types';

interface ShieldIconProps {
  level: AuthenticityLevel;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ShieldIcon: React.FC<ShieldIconProps> = ({ level, size = 'md', className = '' }) => {
  const getColors = () => {
    switch (level) {
      case AuthenticityLevel.VERIFIED:
        return { bg: 'bg-emerald-100', text: 'text-emerald-600', border: 'border-emerald-200' };
      case AuthenticityLevel.SUSPICIOUS:
        return { bg: 'bg-amber-100', text: 'text-amber-600', border: 'border-amber-200' };
      case AuthenticityLevel.MISLEADING:
        return { bg: 'bg-rose-100', text: 'text-rose-600', border: 'border-rose-200' };
      default:
        return { bg: 'bg-slate-100', text: 'text-slate-400', border: 'border-slate-200' };
    }
  };

  const sizes = {
    sm: 'w-6 h-6 p-1',
    md: 'w-10 h-10 p-2',
    lg: 'w-14 h-14 p-3'
  };

  const colors = getColors();

  return (
    <div className={`${sizes[size]} ${colors.bg} ${colors.text} ${colors.border} border rounded-full flex items-center justify-center transition-all duration-300 ${className}`}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        {level === AuthenticityLevel.VERIFIED && <path d="m9 12 2 2 4-4" />}
        {(level === AuthenticityLevel.MISLEADING || level === AuthenticityLevel.SUSPICIOUS) && <line x1="12" y1="8" x2="12" y2="12" />}
        {(level === AuthenticityLevel.MISLEADING || level === AuthenticityLevel.SUSPICIOUS) && <line x1="12" y1="16" x2="12.01" y2="16" />}
      </svg>
    </div>
  );
};
