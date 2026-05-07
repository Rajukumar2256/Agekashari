import React from 'react';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = '' }: LogoProps) {
  return (
    <div className={`flex items-center ${className}`}>
      <span className="font-logo text-2xl font-bold text-white logo-glow tracking-wide">
        Agekasri
      </span>
    </div>
  );
}
