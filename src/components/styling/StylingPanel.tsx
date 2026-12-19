import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  CheckSquare,
  CircleDot,
  Heading,
  LayoutGrid,
  List,
  MessageSquare,
  MousePointerClick,
  Palette,
  Sparkles,
  Square,
  Trash2,
  Type,
  Upload,
  XCircle,
} from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';
import type { CrossButtonPreset, OptionLayoutType } from '../../types/survey';
import { AccordionSection } from '../ui/AccordionSection';
import { ButtonStyleControls } from '../ui/ButtonStyleControls';
import { ColorPicker } from '../ui/ColorPicker';
import { CornerRadiusInput } from '../ui/CornerRadiusInput';
import { OptionStateControls } from '../ui/OptionStateControls';
import { SpacingInput } from '../ui/SpacingInput';
import { ToggleSwitch } from '../ui/ToggleSwitch';
import { NumberField, TypographyControlGroup } from '../ui/TypographyControls';

type StylingAccordionId =
  | 'appearance'
  | 'questionTitle'
  | 'subtitle'
  | 'optionList'
  | 'selectedOption'
  | 'unselectedOption'
  | 'additionalComment'
  | 'ctaButton'
  | 'crossButton'
  | 'thankYou';

const OPTION_LAYOUTS: {
  id: OptionLayoutType;
  label: string;
  desc: string;
  icon: React.ReactNode;
}[] = [
  {
    id: 'radio',
    label: 'Radio Style',
    desc: 'Single select dot',
    icon: <CircleDot className="h-4 w-4" />,
  },
  {
    id: 'checkbox',
    label: 'Checkbox Style',
    desc: 'Multi select check',
    icon: <CheckSquare className="h-4 w-4" />,
  },
  {
    id: 'filled',
    label: 'Filled Option',
    desc: 'Solid soft pill',
    icon: <Square className="h-4 w-4" />,
  },
  {
    id: 'alternative',
    label: 'Alternative',
    desc: '2-col card grid',
    icon: <LayoutGrid className="h-4 w-4" />,
  },
];

const CROSS_PRESETS: { id: CrossButtonPreset; label: string }[] = [
  { id: 'minimal', label: 'Minimal' },
  { id: 'circle-filled', label: 'Circle Fill' },
  { id: 'circle-outlined', label: 'Circle Line' },
  { id: 'rounded-square', label: 'Square' },
  { id: 'soft-pill', label: 'Soft Pill' },
];

export const StylingPanel: React.FC = () => {
  const {
    campaign,
    updateStyling,
    updateThankYouStyling,
    autoSync,
    setPreviewScreen,
    selectedQuestionIndex,
    showToast,
  } = useSurvey();

  const { styling } = campaign;
  const [openId, setOpenId] = useState<StylingAccordionId | null>('appearance');
  const [tySubTab, setTySubTab] = useState<'title' | 'subtitle' | 'image' | 'button'>('title');
  const crossIconInputRef = useRef<HTMLInputElement>(null);

  const toggle = (id: StylingAccordionId) => {
    const next = openId === id ? null : id;
    setOpenId(next);
    if (!autoSync || !next) return;
    if (next === 'thankYou' && campaign.content.thankYou.enabled) {
      setPreviewScreen({ type: 'thankyou' });
    } else if (next !== 'thankYou' && next !== 'appearance' && next !== 'crossButton') {
      setPreviewScreen({
        type: 'question',
        index: Math.min(selectedQuestionIndex, campaign.content.numberOfPages - 1),
      });
    }
  };

  const handleCrossIconUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateStyling('crossButton', {
        customIconUrl: String(reader.result),
        customIconName: file.name,
      });
      showToast('Custom cross icon uploaded!');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-3 pb-8">
      {/* 1. Appearance */}
      <AccordionSection
        title="Appearance"
        subtitle="Background, corners, delay & backdrop"
        icon={<Palette className="h-4 w-4" />}
        isOpen={openId === 'appearance'}
        onToggle={() => toggle('appearance')}
      >
        <div className="grid grid-cols-2 gap-3">
          <ColorPicker
            label="Background Color"
            value={styling.appearance.backgroundColor}
            onChange={(backgroundColor) =>
              updateStyling('appearance', { backgroundColor })
            }
          />
          <NumberField
            label="Display Delay"
            value={styling.appearance.delaySeconds}
            onChange={(delaySeconds) =>
              updateStyling('appearance', { delaySeconds })
            }
            min={0}
            max={30}
            step={0.5}
            suffix="sec"
          />
        </div>

        <CornerRadiusInput
          label="Card Corner Radius (px)"
          value={styling.appearance.cornerRadius}
          onChange={(cornerRadius) =>
            updateStyling('appearance', { cornerRadius })
          }
          max={48}
        />

        <div className="border-t border-slate-100 pt-3.5 space-y-3">
          <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            Backdrop Overlay
          </span>
          <ColorPicker
            label="Backdrop Color"
            value={styling.appearance.backdropColor}
            onChange={(backdropColor) =>
              updateStyling('appearance', { backdropColor })
            }
          />
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[11.5px] font-medium text-slate-600">
                Backdrop Opacity
              </label>
              <span className="text-[11.5px] font-semibold text-brand-600 tabular-nums">
                {styling.appearance.backdropOpacity}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={styling.appearance.backdropOpacity}
              onChange={(e) =>
                updateStyling('appearance', {
                  backdropOpacity: Number(e.target.value),
                })
              }
              className="studio-range w-full"
            />
          </div>
        </div>
      </AccordionSection>

      {/* 2. Question Title Styling */}
      <AccordionSection
        title="Question Title Styling"
        subtitle="Typography, alignment & margins"
        icon={<Heading className="h-4 w-4" />}
        isOpen={openId === 'questionTitle'}
        onToggle={() => toggle('questionTitle')}
      >
        <TypographyControlGroup
          value={styling.questionTitle}
          onChange={(patch) => updateStyling('questionTitle', patch)}
        />
      </AccordionSection>

      {/* 3. Subtitle Styling */}
      <AccordionSection
        title="Subtitle Styling"
        subtitle="Description font, size, style & margins"
        icon={<Type className="h-4 w-4" />}
        isOpen={openId === 'subtitle'}
        onToggle={() => toggle('subtitle')}
      >
        <TypographyControlGroup
          value={styling.subtitle}
          onChange={(patch) => updateStyling('subtitle', patch)}
        />
      </AccordionSection>

      {/* 4. Option List Style */}
      <AccordionSection
        title="Option List Style"
        subtitle="Layout, height, spacing & corners"
        icon={<List className="h-4 w-4" />}
        isOpen={openId === 'optionList'}
        onToggle={() => toggle('optionList')}
      >
        <div className="space-y-2">
          <span className="block text-[11.5px] font-medium text-slate-600">
            Option Layout
          </span>
          <div className="grid grid-cols-2 gap-2">
            {OPTION_LAYOUTS.map((layout) => {
              const active = styling.optionList.layout === layout.id;
              return (
                <button
                  key={layout.id}
                  type="button"
                  onClick={() => updateStyling('optionList', { layout: layout.id })}
                  className={`flex items-start gap-2.5 rounded-xl border p-2.5 text-left transition-all ${
                    active
                      ? 'border-brand-500 bg-brand-50/70 text-brand-700 ring-1 ring-brand-200'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <span
                    className={`mt-0.5 shrink-0 ${
                      active ? 'text-brand-600' : 'text-slate-400'
                    }`}
                  >
                    {layout.icon}
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[12px] font-semibold truncate">
                      {layout.label}
                    </span>
                    <span className="block text-[10.5px] text-slate-400 truncate">
                      {layout.desc}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <NumberField
            label="Option Height"
            value={styling.optionList.height}
            onChange={(height) => updateStyling('optionList', { height })}
            min={30}
            max={120}
          />
          <NumberField
            label="Bullet Space"
            value={styling.optionList.bulletSpacing}
            onChange={(bulletSpacing) =>
              updateStyling('optionList', { bulletSpacing })
            }
            min={0}
            max={32}
          />
          <NumberField
            label="Option Space"
            value={styling.optionList.optionSpacing}
            onChange={(optionSpacing) =>
              updateStyling('optionList', { optionSpacing })
            }
            min={0}
            max={32}
          />
        </div>

        <CornerRadiusInput
          label="Option Corner Radius (px)"
          value={styling.optionList.cornerRadius}
          onChange={(cornerRadius) =>
            updateStyling('optionList', { cornerRadius })
          }
          max={40}
        />
      </AccordionSection>

      {/* 5. Selected Option Styling */}
      <AccordionSection
        title="Selected Option Styling"
        subtitle="Active state borders, colors & text"
        icon={<CheckCircle2 className="h-4 w-4" />}
        isOpen={openId === 'selectedOption'}
        onToggle={() => toggle('selectedOption')}
      >
        <OptionStateControls
          value={styling.selectedOption}
          onChange={(patch) => updateStyling('selectedOption', patch)}
        />
      </AccordionSection>

      {/* 6. Unselected Option Styling */}
      <AccordionSection
        title="Unselected Option Styling"
        subtitle="Default state borders, colors & text"
        icon={<Sparkles className="h-4 w-4" />}
        isOpen={openId === 'unselectedOption'}
        onToggle={() => toggle('unselectedOption')}
      >
        <OptionStateControls
          value={styling.unselectedOption}
          onChange={(patch) => updateStyling('unselectedOption', patch)}
        />
      </AccordionSection>

      {/* 7. Additional Comment Styling */}
      <AccordionSection
        title="Additional Comment Styling"
        subtitle="Input box colors, border & font"
        icon={<MessageSquare className="h-4 w-4" />}
        isOpen={openId === 'additionalComment'}
        onToggle={() => toggle('additionalComment')}
      >
        <OptionStateControls
          value={styling.additionalComment}
          onChange={(patch) => updateStyling('additionalComment', patch)}
        />
      </AccordionSection>

      {/* 8. CTA Button Styling */}
      <AccordionSection
        title="CTA Button Styling"
        subtitle="Size, colors, font, radius & margins"
        icon={<MousePointerClick className="h-4 w-4" />}
        isOpen={openId === 'ctaButton'}
        onToggle={() => toggle('ctaButton')}
      >
        <ButtonStyleControls
          value={styling.ctaButton}
          onChange={(patch) => updateStyling('ctaButton', patch)}
        />
      </AccordionSection>

      {/* 9. Cross Button Styling */}
      <AccordionSection
        title="Cross Button Styling"
        subtitle="Preset styles, custom icon & colors"
        icon={<XCircle className="h-4 w-4" />}
        badge={styling.crossButton.enabled ? 'On' : 'Off'}
        isOpen={openId === 'crossButton'}
        onToggle={() => toggle('crossButton')}
      >
        <div className="rounded-lg bg-slate-50 border border-slate-100 px-3 py-2.5">
          <ToggleSwitch
            label="Enable Cross Button"
            description="Allow users to dismiss the survey"
            checked={styling.crossButton.enabled}
            onChange={(enabled) => updateStyling('crossButton', { enabled })}
            size="sm"
          />
        </div>

        <div className="space-y-2">
          <span className="block text-[11.5px] font-medium text-slate-600">
            Predefined Cross Button Style
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {CROSS_PRESETS.map((preset) => {
              const active =
                styling.crossButton.preset === preset.id &&
                !styling.crossButton.customIconUrl;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() =>
                    updateStyling('crossButton', {
                      preset: preset.id,
                      customIconUrl: null,
                      customIconName: null,
                    })
                  }
                  className={`rounded-lg border px-2 py-2 text-[11px] font-medium transition-all ${
                    active
                      ? 'border-brand-500 bg-brand-50 text-brand-700 ring-1 ring-brand-200'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Upload Custom Icon */}
        <div className="space-y-1.5">
          <span className="block text-[11.5px] font-medium text-slate-600">
            Custom Cross Icon
          </span>
          <input
            ref={crossIconInputRef}
            type="file"
            accept=".svg,.png,.jpg,.jpeg,.webp,image/*"
            onChange={handleCrossIconUpload}
            className="hidden"
          />
          {styling.crossButton.customIconUrl ? (
            <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
              <img
                src={styling.crossButton.customIconUrl}
                alt="Custom close icon"
                className="h-6 w-6 object-contain rounded"
              />
              <span className="flex-1 min-w-0 truncate text-[12px] text-slate-700">
                {styling.crossButton.customIconName || 'custom-icon'}
              </span>
              <button
                type="button"
                onClick={() =>
                  updateStyling('crossButton', {
                    customIconUrl: null,
                    customIconName: null,
                  })
                }
                className="text-slate-400 hover:text-rose-600"
                title="Remove custom icon"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => crossIconInputRef.current?.click()}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-slate-50/70 px-3 py-2 text-[12px] font-medium text-slate-600 hover:border-brand-300 hover:text-brand-600 transition-colors"
            >
              <Upload className="h-3.5 w-3.5" />
              Upload Custom Icon (SVG / PNG)
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <ColorPicker
            label="Cross Color"
            value={styling.crossButton.crossColor}
            onChange={(crossColor) =>
              updateStyling('crossButton', { crossColor })
            }
          />
          <ColorPicker
            label="Fill Color"
            value={styling.crossButton.fillColor}
            onChange={(fillColor) =>
              updateStyling('crossButton', { fillColor })
            }
          />
          <ColorPicker
            label="Stroke Color"
            value={styling.crossButton.strokeColor}
            onChange={(strokeColor) =>
              updateStyling('crossButton', { strokeColor })
            }
          />
        </div>

        <NumberField
          label="Button Size"
          value={styling.crossButton.size}
          onChange={(size) => updateStyling('crossButton', { size })}
          min={20}
          max={56}
        />

        <SpacingInput
          label="Margins (px)"
          value={styling.crossButton.margin}
          onChange={(margin) => updateStyling('crossButton', { margin })}
        />
      </AccordionSection>

      {/* 10. Thank You Page Styling */}
      <AccordionSection
        title="Thank You Page Styling"
        subtitle="Title, subtitle, image & button styles"
        icon={<CheckCircle2 className="h-4 w-4" />}
        badge={campaign.content.thankYou.enabled ? 'On' : 'Off'}
        isOpen={openId === 'thankYou'}
        onToggle={() => toggle('thankYou')}
      >
        <div className="grid grid-cols-4 gap-1 rounded-lg bg-slate-100 p-1">
          {(
            [
              { id: 'title', label: 'Title' },
              { id: 'subtitle', label: 'Subtitle' },
              { id: 'image', label: 'Image' },
              { id: 'button', label: 'Button' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTySubTab(t.id)}
              className={`rounded-md py-1.5 text-[11.5px] font-semibold transition-all ${
                tySubTab === t.id
                  ? 'bg-white text-brand-700 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tySubTab === 'title' && (
          <TypographyControlGroup
            value={styling.thankYou.title}
            onChange={(patch) => updateThankYouStyling('title', patch)}
          />
        )}

        {tySubTab === 'subtitle' && (
          <TypographyControlGroup
            value={styling.thankYou.subtitle}
            onChange={(patch) => updateThankYouStyling('subtitle', patch)}
          />
        )}

        {tySubTab === 'image' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <NumberField
                label="Width"
                value={styling.thankYou.image.width}
                onChange={(width) => updateThankYouStyling('image', { width })}
                min={32}
                max={300}
              />
              <NumberField
                label="Height"
                value={styling.thankYou.image.height}
                onChange={(height) => updateThankYouStyling('image', { height })}
                min={32}
                max={300}
              />
            </div>
            <SpacingInput
              label="Margins (px)"
              value={styling.thankYou.image.margin}
              onChange={(margin) => updateThankYouStyling('image', { margin })}
            />
          </div>
        )}

        {tySubTab === 'button' && (
          <ButtonStyleControls
            value={styling.thankYou.button}
            onChange={(patch) => updateThankYouStyling('button', patch)}
          />
        )}
      </AccordionSection>
    </div>
  );
};
