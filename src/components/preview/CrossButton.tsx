import React from 'react';
import { X } from 'lucide-react';
import type { CrossButtonStyling } from '../../types/survey';
import { getMarginCss } from '../../utils/styleHelpers';

interface CrossButtonProps {
  config: CrossButtonStyling;
  onClick: () => void;
}

export const CrossButton: React.FC<CrossButtonProps> = ({ config, onClick }) => {
  if (!config.enabled) return null;

  const iconSize = Math.max(12, Math.round(config.size * 0.5));

  const getPresetStyle = (): React.CSSProperties => {
    const base: React.CSSProperties = {
      width: `${config.size}px`,
      height: `${config.size}px`,
      margin: getMarginCss(config.margin),
      color: config.crossColor,
    };

    switch (config.preset) {
      case 'minimal':
        return {
          ...base,
          backgroundColor: 'transparent',
          border: 'none',
          borderRadius: '9999px',
        };
      case 'circle-filled':
        return {
          ...base,
          backgroundColor: config.fillColor,
          border: `1px solid ${config.strokeColor}`,
          borderRadius: '9999px',
        };
      case 'circle-outlined':
        return {
          ...base,
          backgroundColor: 'transparent',
          border: `1.5px solid ${config.strokeColor}`,
          borderRadius: '9999px',
        };
      case 'rounded-square':
        return {
          ...base,
          backgroundColor: config.fillColor,
          border: `1px solid ${config.strokeColor}`,
          borderRadius: '8px',
        };
      case 'soft-pill':
        return {
          ...base,
          width: `${config.size + 14}px`,
          backgroundColor: config.fillColor,
          border: `1px solid ${config.strokeColor}`,
          borderRadius: '9999px',
          boxShadow: '0 2px 6px rgba(15, 23, 42, 0.08)',
        };
      default:
        return base;
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Close survey"
      title="Close survey preview"
      style={getPresetStyle()}
      className="flex items-center justify-center shrink-0 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
    >
      {config.customIconUrl ? (
        <img
          src={config.customIconUrl}
          alt="Close"
          style={{ width: `${iconSize + 2}px`, height: `${iconSize + 2}px` }}
          className="object-contain pointer-events-none"
        />
      ) : (
        <X
          style={{
            width: `${iconSize}px`,
            height: `${iconSize}px`,
            color: config.crossColor,
          }}
          strokeWidth={2.2}
        />
      )}
    </button>
  );
};
