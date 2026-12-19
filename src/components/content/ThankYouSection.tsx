import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FileJson,
  Image as ImageIcon,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';
import type { ThankYouRedirectType } from '../../types/survey';
import { ToggleSwitch } from '../ui/ToggleSwitch';

const SAMPLE_LOTTIE_CHECKMARK: Record<string, unknown> = {
  v: '5.5.7',
  fr: 60,
  ip: 0,
  op: 90,
  w: 200,
  h: 200,
  nm: 'SuccessCheck',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Check',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 12, s: [0, 0, 100], e: [110, 110, 100] },
            { t: 28, s: [110, 110, 100], e: [100, 100, 100] },
            { t: 36, s: [100, 100, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: 'gr',
          it: [
            {
              ind: 0,
              ty: 'sh',
              ks: {
                a: 0,
                k: {
                  i: [[0, 0], [0, 0], [0, 0]],
                  o: [[0, 0], [0, 0], [0, 0]],
                  v: [[-34, 2], [-10, 26], [36, -24]],
                  c: false,
                },
              },
            },
            {
              ty: 'st',
              c: { a: 0, k: [1, 1, 1, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 16 },
              lc: 2,
              lj: 2,
            },
            { ty: 'tr', p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Circle',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [0, 0, 100], e: [108, 108, 100] },
            { t: 20, s: [108, 108, 100], e: [100, 100, 100] },
            { t: 30, s: [100, 100, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: 'gr',
          it: [
            { ty: 'el', p: { a: 0, k: [0, 0] }, s: { a: 0, k: [152, 152] } },
            { ty: 'fl', c: { a: 0, k: [0.063, 0.725, 0.506, 1] }, o: { a: 0, k: 100 } },
            { ty: 'tr', p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
  ],
};

export const ThankYouSection: React.FC = () => {
  const { campaign, dispatch, showToast, autoSync, setPreviewScreen } = useSurvey();
  const { thankYou } = campaign.content;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleToggle = (enabled: boolean) => {
    dispatch({ type: 'UPDATE_THANK_YOU', patch: { enabled } });
    if (enabled && autoSync) {
      setPreviewScreen({ type: 'thankyou' });
    }
  };

  const processFile = (file: File) => {
    const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
    const isImage = ['png', 'jpg', 'jpeg', 'gif'].includes(ext);
    const isLottie = ext === 'json';

    if (!isImage && !isLottie) {
      showToast('Unsupported format. Please upload PNG, JPG, JPEG, GIF, or Lottie (.json).');
      return;
    }

    if (isLottie) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result)) as Record<string, unknown>;
          dispatch({
            type: 'UPDATE_THANK_YOU',
            patch: {
              media: {
                type: 'lottie',
                name: file.name,
                lottieData: parsed,
              },
            },
          });
          showToast('Lottie animation uploaded!');
        } catch {
          showToast('Invalid Lottie JSON file.');
        }
      };
      reader.readAsText(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      dispatch({
        type: 'UPDATE_THANK_YOU',
        patch: {
          media: {
            type: 'image',
            name: file.name,
            url: String(reader.result),
          },
        },
      });
      showToast('Media uploaded to Thank You page!');
    };
    reader.readAsDataURL(file);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Enable/Disable Card */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-panel">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-[18px] w-[18px]" />
          </div>
          <div className="flex-1 min-w-0">
            <ToggleSwitch
              label="Enable Thank You Page"
              description="Show a confirmation screen after the final question"
              checked={thankYou.enabled}
              onChange={handleToggle}
            />
          </div>
        </div>
      </div>

      {!thankYou.enabled ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-6 text-center space-y-2">
          <p className="text-[13px] font-medium text-slate-600">
            Thank You Page is disabled
          </p>
          <p className="text-[12px] text-slate-400">
            Toggle it on above to configure media, title, message, and CTA redirect.
          </p>
        </div>
      ) : (
        <>
          {/* Media Upload */}
          <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-panel space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-brand-600" />
                <h4 className="text-[13px] font-semibold text-slate-800">
                  Upload Media
                </h4>
              </div>
              <span className="text-[10.5px] font-medium text-slate-400">
                PNG · JPG · JPEG · GIF · Lottie
              </span>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".png,.jpg,.jpeg,.gif,.json,application/json,image/png,image/jpeg,image/gif"
              onChange={handleFileSelect}
              className="hidden"
            />

            {thankYou.media ? (
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200 overflow-hidden">
                  {thankYou.media.type === 'image' && thankYou.media.url ? (
                    <img
                      src={thankYou.media.url}
                      alt={thankYou.media.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <FileJson className="h-5 w-5 text-emerald-600" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-medium text-slate-800 truncate">
                    {thankYou.media.name}
                  </p>
                  <p className="text-[11px] uppercase tracking-wide text-slate-400">
                    {thankYou.media.type === 'lottie' ? 'Lottie JSON Animation' : 'Image / GIF'}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11.5px] font-medium text-slate-600 hover:border-brand-300 hover:text-brand-600"
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      dispatch({ type: 'UPDATE_THANK_YOU', patch: { media: null } })
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    title="Remove media"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`cursor-pointer rounded-xl border-2 border-dashed p-5 text-center transition-all ${
                  isDragging
                    ? 'border-brand-500 bg-brand-50'
                    : 'border-slate-200 bg-slate-50/50 hover:border-brand-300 hover:bg-brand-50/30'
                }`}
              >
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm border border-slate-100 text-brand-600">
                  <Upload className="h-4 w-4" />
                </div>
                <p className="text-[12.5px] font-medium text-slate-700">
                  Click to upload or drag &amp; drop
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Supports PNG, JPG, JPEG, GIF, and Lottie (.json)
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                dispatch({
                  type: 'UPDATE_THANK_YOU',
                  patch: {
                    media: {
                      type: 'lottie',
                      name: 'sample-success-check.json',
                      lottieData: SAMPLE_LOTTIE_CHECKMARK,
                    },
                  },
                });
                showToast('Loaded sample Lottie animation!');
              }}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11.5px] font-medium text-slate-600 hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50/50 transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
              Load sample Lottie animation
            </button>
          </div>

          {/* Copy */}
          <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-panel space-y-3.5">
            <div className="space-y-1.5">
              <label className="block text-[12px] font-medium text-slate-700">
                Thank You Title
              </label>
              <input
                type="text"
                value={thankYou.title}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_THANK_YOU',
                    patch: { title: e.target.value },
                  })
                }
                placeholder="Thank you!"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-800 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[12px] font-medium text-slate-700">
                Thank You Subtitle / Description
              </label>
              <textarea
                rows={3}
                value={thankYou.subtitle}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_THANK_YOU',
                    patch: { subtitle: e.target.value },
                  })
                }
                placeholder="Share a warm closing message..."
                className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-800 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              />
            </div>
          </div>

          {/* CTA Button & Redirect */}
          <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-panel space-y-3.5">
            <div className="flex items-center gap-2">
              <ExternalLink className="h-4 w-4 text-brand-600" />
              <h4 className="text-[13px] font-semibold text-slate-800">
                CTA Button &amp; Redirect
              </h4>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[12px] font-medium text-slate-700">
                Button Text
              </label>
              <input
                type="text"
                value={thankYou.ctaText}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_THANK_YOU',
                    patch: { ctaText: e.target.value },
                  })
                }
                placeholder="e.g., Back to Home"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-800 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[12px] font-medium text-slate-700">
                Redirect Action
              </label>
              <select
                value={thankYou.redirectType}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_THANK_YOU',
                    patch: { redirectType: e.target.value as ThankYouRedirectType },
                  })
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              >
                <option value="url">Redirect to URL</option>
                <option value="close">Close Survey</option>
                <option value="restart">Restart Survey</option>
              </select>
            </div>

            {thankYou.redirectType === 'url' && (
              <div className="space-y-1.5 animate-fade-in">
                <label className="block text-[12px] font-medium text-slate-700">
                  Destination URL
                </label>
                <input
                  type="url"
                  value={thankYou.redirectUrl}
                  onChange={(e) =>
                    dispatch({
                      type: 'UPDATE_THANK_YOU',
                      patch: { redirectUrl: e.target.value },
                    })
                  }
                  placeholder="https://your-site.com"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-800 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
