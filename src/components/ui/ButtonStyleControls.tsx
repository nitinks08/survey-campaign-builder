import React from 'react';
import type { ButtonStyling } from '../../types/survey';
import { ColorPicker } from './ColorPicker';
import { CornerRadiusInput } from './CornerRadiusInput';
import { SpacingInput } from './SpacingInput';
import { AlignmentControl, FontStyleToggle } from './TextFormatControls';
import { ToggleSwitch } from './ToggleSwitch';
import { FontSelect, NumberField } from './TypographyControls';

interface ButtonStyleControlsProps {
  value: ButtonStyling;
  onChange: (patch: Partial<ButtonStyling>) => void;
}

export const ButtonStyleControls: React.FC<ButtonStyleControlsProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className="space-y-3.5">
      <div className="rounded-lg bg-slate-50 border border-slate-100 px-3 py-2.5">
        <ToggleSwitch
          label="Occupy Full Width"
          description="Stretch button across full card width"
          checked={value.fullWidth}
          onChange={(fullWidth) => onChange({ fullWidth })}
          size="sm"
        />
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <ColorPicker
          label="Background"
          value={value.backgroundColor}
          onChange={(backgroundColor) => onChange({ backgroundColor })}
        />
        <ColorPicker
          label="Text"
          value={value.textColor}
          onChange={(textColor) => onChange({ textColor })}
        />
        <ColorPicker
          label="Border"
          value={value.borderColor}
          onChange={(borderColor) => onChange({ borderColor })}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <FontSelect
          label="Font"
          value={value.fontFamily}
          onChange={(fontFamily) => onChange({ fontFamily })}
        />
        <NumberField
          label="Font Size"
          value={value.fontSize}
          onChange={(fontSize) => onChange({ fontSize })}
          min={10}
          max={28}
          step={0.5}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <FontStyleToggle
          value={value.fontStyle}
          onChange={(fontStyle) => onChange({ fontStyle })}
        />
        <AlignmentControl
          value={value.alignment}
          onChange={(alignment) => onChange({ alignment })}
        />
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <NumberField
          label="Height"
          value={value.height}
          onChange={(height) => onChange({ height })}
          min={28}
          max={90}
        />
        <div className={value.fullWidth ? 'opacity-45 pointer-events-none' : ''}>
          <NumberField
            label="Width"
            value={value.width}
            onChange={(width) => onChange({ width })}
            min={60}
            max={340}
          />
        </div>
        <NumberField
          label="Border Width"
          value={value.borderWidth}
          onChange={(borderWidth) => onChange({ borderWidth })}
          min={0}
          max={8}
        />
      </div>

      <CornerRadiusInput
        value={value.cornerRadius}
        onChange={(cornerRadius) => onChange({ cornerRadius })}
        max={50}
      />

      <SpacingInput
        label="Margins (px)"
        value={value.margin}
        onChange={(margin) => onChange({ margin })}
      />
    </div>
  );
};
