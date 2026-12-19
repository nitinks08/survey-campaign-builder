import React from 'react';

interface ColorPickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({
  label,
  value,
  onChange,
}) => {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11.5px] font-medium text-slate-600 truncate">
        {label}
      </label>
      <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2 py-1.5 focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100 transition-all">
        <label className="relative h-6 w-6 shrink-0 cursor-pointer overflow-hidden rounded-md border border-slate-200 shadow-inner">
          <input
            type="color"
            value={/^#[0-9A-Fa-f]{6}$/.test(value) ? value : '#000000'}
            onChange={(e) => onChange(e.target.value.toUpperCase())}
            className="absolute -inset-2 h-10 w-10 cursor-pointer border-0 p-0"
          />
        </label>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          maxLength={9}
          spellCheck={false}
          className="w-full min-w-0 bg-transparent text-[12px] font-mono uppercase text-slate-700 focus:outline-none"
        />
      </div>
    </div>
  );
};
