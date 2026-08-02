import React, { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Day 1 (Initial Presentation)',
  afterLabel = 'Day 14 (Follow-up Care)',
}) => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleSliderMove = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPos(Number(e.target.value));
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
        <span className="text-amber-600 dark:text-amber-400 font-bold">← {beforeLabel}</span>
        <span className="flex items-center gap-1 text-slate-400">
          <SlidersHorizontal className="w-3.5 h-3.5" /> Drag Slider
        </span>
        <span className="text-emerald-600 dark:text-emerald-400 font-bold">{afterLabel} →</span>
      </div>

      <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-inner bg-slate-900 select-none">
        
        {/* After Image (Background) */}
        <img
          src={afterImage}
          alt={afterLabel}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-emerald-950/80 text-emerald-300 text-[11px] font-bold px-2.5 py-1 rounded-full border border-emerald-800/80 backdrop-blur-md">
          {afterLabel}
        </div>

        {/* Before Image (Clipped Foreground) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src={beforeImage}
            alt={beforeLabel}
            className="absolute inset-0 w-full h-full object-cover max-w-none"
            style={{ width: '100%', height: '100%' }}
          />
          <div className="absolute top-3 left-3 bg-amber-950/80 text-amber-300 text-[11px] font-bold px-2.5 py-1 rounded-full border border-amber-800/80 backdrop-blur-md">
            {beforeLabel}
          </div>
        </div>

        {/* Divider Line */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-10 pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white dark:bg-slate-800 border-2 border-blue-600 flex items-center justify-center text-blue-600 shadow-lg">
            <SlidersHorizontal className="w-4 h-4" />
          </div>
        </div>

        {/* Hidden Range Input overlay for easy touch/mouse dragging */}
        <input
          type="range"
          min="0"
          max="100"
          value={sliderPos}
          onChange={handleSliderMove}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        />
      </div>
    </div>
  );
};
