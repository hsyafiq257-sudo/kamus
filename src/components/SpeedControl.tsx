import React from 'react';
import { Gauge } from 'lucide-react';
import { SpeechSpeed } from '@/src/utils/speech';

interface SpeedControlProps {
  speed: SpeechSpeed;
  onChange: (speed: SpeechSpeed) => void;
}

export const SpeedControl: React.FC<SpeedControlProps> = ({ speed, onChange }) => {
  return (
    <div className="inline-flex items-center gap-2">
      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
        <Gauge className="w-3.5 h-3.5" aria-hidden="true" />
        Kecepatan
      </span>
      <div
        role="group"
        aria-label="Kecepatan bicara audio"
        className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
      >
        <button
          type="button"
          onClick={() => onChange(1.0)}
          className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            speed === 1.0
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          Normal 1.0x
        </button>
        <button
          type="button"
          onClick={() => onChange(0.75)}
          className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            speed === 0.75
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          Lambat 0.75x
        </button>
      </div>
    </div>
  );
};
