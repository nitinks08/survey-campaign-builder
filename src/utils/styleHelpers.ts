import type { CSSProperties } from 'react';
import type {
  ButtonStyling,
  CornerRadiusValues,
  FontStyleFlags,
  OptionStateStyling,
  SpacingValues,
  TextAlignment,
  TypographyStyle,
} from '../types/survey';

export function hexToRgba(hex: string, opacityPercent: number): string {
  const cleaned = hex.replace('#', '').trim();
  const fullHex =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned.padEnd(6, '0').slice(0, 6);

  const num = parseInt(fullHex, 16);
  const r = Number.isNaN(num) ? 15 : (num >> 16) & 255;
  const g = Number.isNaN(num) ? 23 : (num >> 8) & 255;
  const b = Number.isNaN(num) ? 42 : num & 255;
  const alpha = Math.max(0, Math.min(100, opacityPercent)) / 100;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function getBorderRadiusCss(radius: CornerRadiusValues): string {
  return `${radius.topLeft}px ${radius.topRight}px ${radius.bottomRight}px ${radius.bottomLeft}px`;
}

export function getMarginCss(spacing: SpacingValues): string {
  return `${spacing.top}px ${spacing.right}px ${spacing.bottom}px ${spacing.left}px`;
}

export function getFontStyleCss(
  flags: FontStyleFlags,
  baseWeight = 400
): Pick<CSSProperties, 'fontWeight' | 'fontStyle' | 'textDecoration'> {
  return {
    fontWeight: flags.bold ? Math.max(baseWeight, 700) : baseWeight,
    fontStyle: flags.italic ? 'italic' : 'normal',
    textDecoration: flags.underline ? 'underline' : 'none',
  };
}

export function getTypographyCss(style: TypographyStyle): CSSProperties {
  return {
    color: style.color,
    fontFamily: style.fontFamily,
    fontSize: `${style.fontSize}px`,
    textAlign: style.alignment,
    margin: getMarginCss(style.margin),
    ...getFontStyleCss(style.fontStyle, style.fontWeight),
  };
}

export function getOptionTextCss(style: OptionStateStyling): CSSProperties {
  return {
    color: style.textColor,
    fontFamily: style.fontFamily,
    fontSize: `${style.fontSize}px`,
    textAlign: style.alignment,
    ...getFontStyleCss(style.fontStyle, style.fontWeight),
  };
}

export function getFlexJustify(alignment: TextAlignment): CSSProperties['justifyContent'] {
  if (alignment === 'center') return 'center';
  if (alignment === 'right') return 'flex-end';
  return 'flex-start';
}

export function getButtonCss(style: ButtonStyling): CSSProperties {
  return {
    width: style.fullWidth ? '100%' : `${style.width}px`,
    maxWidth: '100%',
    height: `${style.height}px`,
    backgroundColor: style.backgroundColor,
    color: style.textColor,
    borderColor: style.borderColor,
    borderWidth: `${style.borderWidth}px`,
    borderStyle: style.borderWidth > 0 ? 'solid' : 'none',
    borderRadius: getBorderRadiusCss(style.cornerRadius),
    fontFamily: style.fontFamily,
    fontSize: `${style.fontSize}px`,
    margin: getMarginCss(style.margin),
    ...getFontStyleCss(style.fontStyle, 500),
  };
}
