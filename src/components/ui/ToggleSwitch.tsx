import React from 'react';

interface ToggleSwitchProps {
  label?: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  size?: 'sm' | 'md';
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  label,
  description,
  checked,
  onChange,
  size = 'md',
}) => {
  const trackClass = size === 'sm' ? 'h-5 w-9' : 'h-6 w-11';
  const thumbClass = size === 'sm' ? 'h-3.5 w-3.5' : 'h-[18px] w-[18px]';
  const translateClass =
    size === 'sm'
      ? checked
        ? 'translate-x-[18px]'
        : 'translate-x-[3px]'
      : checked
      ? 'translate-x-[22px]'
      : 'translate-x-[3px]';

  return (
    <div className="flex items-center justify-between gap-3">
      {(label || description) && (
        <div className="min-w-0">
          {label && (
            <span className="block text-[12.5px] font-medium text-slate-700">
              {label}
            </span>
          )}
          {description && (
            <span className="block text-[11px] text-slate-400 mt-0.5">
              {description}
            </span>
          )}
        </div>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-1 ${trackClass} ${
          checked ? 'bg-brand-600' : 'bg-slate-200 hover:bg-slate-300'
        }`}
      >
        <span
          className={`pointer-events-none inline-block transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ${thumbClass} ${translateClass}`}
        />
      </button>
    </div>
  );
};
