import React, { useState } from 'react';
import { Link2, Unlink2 } from 'lucide-react';
import type { CornerRadiusValues } from '../../types/survey';

interface CornerRadiusInputProps {
  label?: string;
  value: CornerRadiusValues;
  onChange: (value: CornerRadiusValues) => void;
  max?: number;
}

export const CornerRadiusInput: React.FC<CornerRadiusInputProps> = ({
  label = 'Corner Radius',
  value,
  onChange,
  max = 60,
}) => {
  const allEqual =
    value.topLeft === value.topRight &&
    value.topRight === value.bottomLeft &&
    value.bottomLeft === value.bottomRight;

  const [linked, setLinked] = useState<boolean>(allEqual);

  const handleChange = (key: keyof CornerRadiusValues, raw: number) => {
    const safe = Math.max(0, Math.min(max, Number.isNaN(raw) ? 0 : raw));
    if (linked) {
      onChange({
        topLeft: safe,
        topRight: safe,
        bottomLeft: safe,
        bottomRight: safe,
      });
    } else {
      onChange({ ...value, [key]: safe });
    }
  };

  const fields: { key: keyof CornerRadiusValues; short: string; title: string }[] = [
    { key: 'topLeft', short: 'TL', title: 'Top Left' },
    { key: 'topRight', short: 'TR', title: 'Top Right' },
    { key: 'bottomLeft', short: 'BL', title: 'Bottom Left' },
    { key: 'bottomRight', short: 'BR', title: 'Bottom Right' },
  ];

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-[11.5px] font-medium text-slate-600">{label}</span>
        <button
          type="button"
          onClick={() => setLinked((prev) => !prev)}
          title={linked ? 'Unlink corners' : 'Link all four corners'}
          className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10.5px] font-medium transition-colors ${
            linked
              ? 'bg-brand-50 text-brand-600'
              : 'bg-slate-100 text-slate-500 hover:text-slate-700'
          }`}
        >
          {linked ? <Link2 className="h-3 w-3" /> : <Unlink2 className="h-3 w-3" />}
          {linked ? 'Linked' : 'Custom'}
        </button>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {fields.map((f) => (
          <div key={f.key} className="relative" title={f.title}>
            <span className="block text-[10px] font-medium text-slate-400 mb-1">
              {f.short}
            </span>
            <input
              type="number"
              min={0}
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
