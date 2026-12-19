import React from 'react';
import { AlignCenter, AlignLeft, AlignRight, Bold, Italic, Underline } from 'lucide-react';
import type { FontStyleFlags, TextAlignment } from '../../types/survey';

interface AlignmentControlProps {
  label?: string;
  value: TextAlignment;
  onChange: (value: TextAlignment) => void;
}

export const AlignmentControl: React.FC<AlignmentControlProps> = ({
  label = 'Alignment',
  value,
  onChange,
}) => {
  const options: { id: TextAlignment; icon: React.ReactNode; title: string }[] = [
    { id: 'left', icon: <AlignLeft className="h-3.5 w-3.5" />, title: 'Align Left' },
    { id: 'center', icon: <AlignCenter className="h-3.5 w-3.5" />, title: 'Align Center' },
    { id: 'right', icon: <AlignRight className="h-3.5 w-3.5" />, title: 'Align Right' },
  ];

  return (
    <div className="space-y-1.5">
      <span className="block text-[11.5px] font-medium text-slate-600">{label}</span>
      <div className="inline-flex w-full rounded-lg border border-slate-200 bg-slate-50 p-0.5">
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            title={opt.title}
            onClick={() => onChange(opt.id)}
            className={`flex flex-1 items-center justify-center rounded-md py-1.5 transition-all ${
              value === opt.id
                ? 'bg-white text-brand-600 shadow-sm ring-1 ring-slate-200/80'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {opt.icon}
          </button>
        ))}
      </div>
    </div>
  );
};

interface FontStyleToggleProps {
  label?: string;
  value: FontStyleFlags;
  onChange: (value: FontStyleFlags) => void;
}

export const FontStyleToggle: React.FC<FontStyleToggleProps> = ({
  label = 'Font Style',
  value,
  onChange,
}) => {
  const items: { key: keyof FontStyleFlags; icon: React.ReactNode; title: string }[] = [
    { key: 'bold', icon: <Bold className="h-3.5 w-3.5" />, title: 'Bold' },
    { key: 'italic', icon: <Italic className="h-3.5 w-3.5" />, title: 'Italic' },
    { key: 'underline', icon: <Underline className="h-3.5 w-3.5" />, title: 'Underline' },
  ];

  return (
    <div className="space-y-1.5">
      <span className="block text-[11.5px] font-medium text-slate-600">{label}</span>
      <div className="inline-flex w-full rounded-lg border border-slate-200 bg-slate-50 p-0.5">
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            title={item.title}
            onClick={() => onChange({ ...value, [item.key]: !value[item.key] })}
            className={`flex flex-1 items-center justify-center rounded-md py-1.5 transition-all ${
              value[item.key]
                ? 'bg-brand-600 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {item.icon}
          </button>
        ))}
      </div>
    </div>
  );
};
