import React from 'react';
import { FONT_OPTIONS, FONT_WEIGHT_OPTIONS } from '../../data/defaultSurvey';
import type {
  FontStyleFlags,
  SpacingValues,
  TextAlignment,
  TypographyStyle,
} from '../../types/survey';
import { ColorPicker } from './ColorPicker';
import { SpacingInput } from './SpacingInput';
import { AlignmentControl, FontStyleToggle } from './TextFormatControls';

interface NumberFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
}

export const NumberField: React.FC<NumberFieldProps> = ({
  label,
  value,
  onChange,
  min = 0,
  max = 500,
  step = 1,
  suffix = 'px',
}) => (
  <div className="space-y-1.5">
    <label className="block text-[11.5px] font-medium text-slate-600 truncate">
      {label}
    </label>
    <div className="flex items-center rounded-lg border border-slate-200 bg-white focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100 overflow-hidden">
      <input
        type="number"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => {
          const parsed = Number(e.target.value);
          if (!Number.isNaN(parsed)) {
            onChange(Math.max(min, Math.min(max, parsed)));
          }
        }}
        className="w-full min-w-0 bg-transparent px-2.5 py-1.5 text-[12px] text-slate-700 focus:outline-none"
      />
      {suffix && (
        <span className="border-l border-slate-100 bg-slate-50 px-2 py-1.5 text-[10.5px] font-medium text-slate-400 shrink-0">
          {suffix}
        </span>
      )}
    </div>
  </div>
);

interface FontSelectProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
}

export const FontSelect: React.FC<FontSelectProps> = ({
  label = 'Font Family',
  value,
  onChange,
}) => (
  <div className="space-y-1.5">
    <label className="block text-[11.5px] font-medium text-slate-600">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[12px] text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
    >
      {FONT_OPTIONS.map((font) => (
        <option key={font.value} value={font.value}>
          {font.label}
        </option>
      ))}
    </select>
  </div>
);

interface WeightSelectProps {
  label?: string;
  value: number;
  onChange: (value: number) => void;
}

export const WeightSelect: React.FC<WeightSelectProps> = ({
  label = 'Font Weight',
  value,
  onChange,
}) => (
  <div className="space-y-1.5">
    <label className="block text-[11.5px] font-medium text-slate-600">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[12px] text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
    >
      {FONT_WEIGHT_OPTIONS.map((w) => (
        <option key={w.value} value={w.value}>
          {w.label}
        </option>
      ))}
    </select>
  </div>
);

interface TypographyControlGroupProps {
  value: TypographyStyle;
  onChange: (patch: Partial<TypographyStyle>) => void;
  showWeight?: boolean;
}

export const TypographyControlGroup: React.FC<TypographyControlGroupProps> = ({
  value,
  onChange,
  showWeight = true,
}) => {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <ColorPicker
          label="Color"
          value={value.color}
          onChange={(color) => onChange({ color })}
        />
        <FontSelect
          value={value.fontFamily}
          onChange={(fontFamily) => onChange({ fontFamily })}
        />
      </div>

      <div className={`grid gap-3 ${showWeight ? 'grid-cols-2' : 'grid-cols-1'}`}>
        <NumberField
          label="Font Size"
          value={value.fontSize}
          onChange={(fontSize) => onChange({ fontSize })}
          min={8}
          max={48}
          step={0.5}
        />
        {showWeight && (
          <WeightSelect
            value={value.fontWeight}
            onChange={(fontWeight) => onChange({ fontWeight })}
          />
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <FontStyleToggle
          value={value.fontStyle}
          onChange={(fontStyle: FontStyleFlags) => onChange({ fontStyle })}
        />
        <AlignmentControl
          value={value.alignment}
          onChange={(alignment: TextAlignment) => onChange({ alignment })}
        />
      </div>

      <SpacingInput
        label="Margin (px)"
        value={value.margin}
        onChange={(margin: SpacingValues) => onChange({ margin })}
      />
    </div>
  );
};
