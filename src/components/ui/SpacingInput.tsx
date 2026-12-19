import React from 'react';
import type { SpacingValues } from '../../types/survey';

interface SpacingInputProps {
  label?: string;
  value: SpacingValues;
  onChange: (value: SpacingValues) => void;
  min?: number;
  max?: number;
}

export const SpacingInput: React.FC<SpacingInputProps> = ({
  label = 'Margins (px)',
  value,
  onChange,
  min = -40,
  max = 80,
}) => {
  const fields: { key: keyof SpacingValues; short: string; title: string }[] = [
    { key: 'top', short: 'Top', title: 'Top margin' },
    { key: 'bottom', short: 'Bottom', title: 'Bottom margin' },
    { key: 'left', short: 'Left', title: 'Left margin' },
    { key: 'right', short: 'Right', title: 'Right margin' },
  ];

  const handleChange = (key: keyof SpacingValues, raw: number) => {
    const safe = Math.max(min, Math.min(max, Number.isNaN(raw) ? 0 : raw));
    onChange({ ...value, [key]: safe });
  };

  return (
    <div className="space-y-1.5">
      <span className="block text-[11.5px] font-medium text-slate-600">{label}</span>
      <div className="grid grid-cols-4 gap-2">
        {fields.map((f) => (
          <div key={f.key} title={f.title}>
            <span className="block text-[10px] font-medium text-slate-400 mb-1">
              {f.short}
            </span>
            <input
              type="number"
              min={min}
              max={max}
              value={value[f.key]}
              onChange={(e) => handleChange(f.key, Number(e.target.value))}
              className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[12px] text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
