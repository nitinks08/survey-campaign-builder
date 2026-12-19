import React from 'react';
import type { OptionStateStyling } from '../../types/survey';
import { ColorPicker } from './ColorPicker';
import { AlignmentControl, FontStyleToggle } from './TextFormatControls';
import { FontSelect, NumberField, WeightSelect } from './TypographyControls';

interface OptionStateControlsProps {
  value: OptionStateStyling;
  onChange: (patch: Partial<OptionStateStyling>) => void;
}

export const OptionStateControls: React.FC<OptionStateControlsProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <ColorPicker
          label="Border Color"
          value={value.borderColor}
          onChange={(borderColor) => onChange({ borderColor })}
        />
        <ColorPicker
          label="Text Color"
          value={value.textColor}
          onChange={(textColor) => onChange({ textColor })}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <ColorPicker
          label="Background Color"
          value={value.backgroundColor}
          onChange={(backgroundColor) => onChange({ backgroundColor })}
        />
        <NumberField
          label="Border Width"
          value={value.borderWidth}
          onChange={(borderWidth) => onChange({ borderWidth })}
          min={0}
          max={8}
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
          min={9}
          max={28}
          step={0.5}
        />
      </div>

      <WeightSelect
        value={value.fontWeight}
        onChange={(fontWeight) => onChange({ fontWeight })}
      />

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
    </div>
  );
};
