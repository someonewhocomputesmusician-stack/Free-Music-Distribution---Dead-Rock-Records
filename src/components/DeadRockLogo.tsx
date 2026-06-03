import React from 'react';

interface DeadRockLogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function DeadRockLogo({ className = '', iconOnly = false, size = 'md' }: DeadRockLogoProps) {
  let sizeClasses = 'h-10';
  let iconSize = 'w-10 h-10';

  if (size === 'sm') {
    sizeClasses = 'h-6 text-sm';
    iconSize = 'w-6 h-6';
  } else if (size === 'lg') {
    sizeClasses = 'h-16 text-3xl';
    iconSize = 'w-16 h-16';
  } else {
    sizeClasses = 'h-10 text-xl';
    iconSize = 'w-10 h-10';
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Sleek Custom Vinyl & Thunder/Skull Slash Rock Icon */}
      <div className={`relative flex items-center justify-center shrink-0 ${iconSize}`}>
        {/* Outer Vinyl Edge */}
        <div className="absolute inset-0 rounded-full border-2 border-red-500 bg-neutral-900 animate-[spin_8s_linear_infinite]" />
        
        {/* Vinyl Groves */}
        <div className="absolute inset-1.5 rounded-full border border-dashed border-neutral-700" />
        <div className="absolute inset-3 rounded-full border border-neutral-800" />
        
        {/* Red Vinyl Label */}
        <div className="absolute inset-4 rounded-full bg-red-600 flex items-center justify-center">
          {/* Record Center Spindle Hole */}
          <div className="w-1.5 h-1.5 rounded-full bg-neutral-950" />
        </div>

        {/* Dual Lightning Bolt overlaying the Vinyl - symbolizing "Dead Rock" */}
        <svg
          className="absolute w-5 h-5 text-neutral-100 z-10 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M19 11h-6V3l-9 10h6v8l9-10z" />
        </svg>
      </div>

      {!iconOnly && (
        <div className="flex flex-col select-none">
          <div className="flex items-center gap-1.5 font-sans font-black tracking-tighter leading-none text-neutral-50">
            <span>DEAD</span>
            <span className="text-red-500 bg-red-950/40 px-1 border border-red-800/20 rounded">ROCK</span>
          </div>
          <span className="text-[9px] font-mono tracking-[0.25em] text-neutral-400 font-bold uppercase leading-none mt-1">
            M u s i c &nbsp; D i s t r i b u t i o n
          </span>
        </div>
      )}
    </div>
  );
}
export default DeadRockLogo;
