import React, { useEffect, useState } from 'react';
import Lottie from 'lottie-react';
import {
  Check,
  CheckCircle2,
  Clock,
  Lock,
  RotateCcw,
  Sparkles,
  Unlock,
  Wifi,
  BatteryMedium,
  Signal,
} from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';
import {
  getBorderRadiusCss,
  getButtonCss,
  getFlexJustify,
  getMarginCss,
  getOptionTextCss,
  getTypographyCss,
  hexToRgba,
} from '../../utils/styleHelpers';
import { CrossButton } from './CrossButton';

export const LiveMobilePreview: React.FC = () => {
  const {
    campaign,
    previewScreen,
    setPreviewScreen,
    autoSync,
    setAutoSync,
    showToast,
  } = useSurvey();

  const { content, styling } = campaign;
  const { questions, thankYou } = content;

  // Interactive preview response state
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string[]>>({});
  const [comments, setComments] = useState<Record<string, string>>({});
  const [dismissed, setDismissed] = useState(false);
  const [delayRemaining, setDelayRemaining] = useState<number>(0);
  const [delayWaiting, setDelayWaiting] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const isCheckbox = styling.optionList.layout === 'checkbox';
  const isFilled = styling.optionList.layout === 'filled';
  const isAlternative = styling.optionList.layout === 'alternative';

  // Clean up timer on unmount
  useEffect(() => {
    if (!delayWaiting) return;
    if (delayRemaining <= 0) {
      setDelayWaiting(false);
      setAnimKey((k) => k + 1);
      return;
    }
    const timer = window.setTimeout(() => {
      setDelayRemaining((prev) => Math.max(0, Number((prev - 0.1).toFixed(1))));
    }, 100);
    return () => window.clearTimeout(timer);
  }, [delayWaiting, delayRemaining]);

  const replaySurvey = () => {
    setDismissed(false);
    setSelectedOptions({});
    setComments({});
    setPreviewScreen({ type: 'question', index: 0 });
    const delay = styling.appearance.delaySeconds;
    if (delay > 0) {
      setDelayRemaining(delay);
      setDelayWaiting(true);
    } else {
      setDelayWaiting(false);
      setAnimKey((k) => k + 1);
    }
  };

  const handleToggleOption = (questionId: string, optionId: string) => {
    setSelectedOptions((prev) => {
      const current = prev[questionId] ?? [];
      if (isCheckbox) {
        return {
          ...prev,
          [questionId]: current.includes(optionId)
            ? current.filter((id) => id !== optionId)
            : [...current, optionId],
        };
      }
      return { ...prev, [questionId]: [optionId] };
    });
  };

  const handleQuestionSubmit = (qIndex: number) => {
    const q = questions[qIndex];
    if (!q) return;
    const picked = selectedOptions[q.id] ?? [];

    // Check conditional logic rules in order
    const matchedRule = q.logic.find((rule) => picked.includes(rule.optionId));
    if (matchedRule) {
      if (matchedRule.action === 'redirect_url') {
        showToast(`Logic triggered → Redirect to ${matchedRule.redirectUrl || 'URL'}`);
        return;
      }
      if (matchedRule.action === 'thank_you' && thankYou.enabled) {
        showToast('Logic triggered → Skipped to Thank You page');
        setPreviewScreen({ type: 'thankyou' });
        return;
      }
      if (
        matchedRule.action === 'go_to_question' &&
        matchedRule.targetQuestionIndex !== undefined &&
        matchedRule.targetQuestionIndex < questions.length
      ) {
        showToast(`Logic triggered → Jumped to Question ${matchedRule.targetQuestionIndex + 1}`);
        setPreviewScreen({ type: 'question', index: matchedRule.targetQuestionIndex });
        return;
      }
    }

    // Default flow
    if (qIndex + 1 < questions.length) {
      setPreviewScreen({ type: 'question', index: qIndex + 1 });
    } else if (thankYou.enabled) {
      setPreviewScreen({ type: 'thankyou' });
    } else {
      showToast('Survey submitted! (Thank You page is disabled)');
    }
  };

  const handleThankYouAction = () => {
    if (thankYou.redirectType === 'restart') {
      replaySurvey();
      showToast('Survey restarted');
    } else if (thankYou.redirectType === 'close') {
      setDismissed(true);
      showToast('Survey closed');
    } else {
      showToast(`Would redirect to: ${thankYou.redirectUrl || 'https://...'}`);
    }
  };

  const currentQuestion =
    previewScreen.type === 'question'
      ? questions[Math.min(previewScreen.index, questions.length - 1)]
      : null;

  const currentQIndex =
    previewScreen.type === 'question'
      ? Math.min(previewScreen.index, questions.length - 1)
      : 0;

  const backdropRgba = hexToRgba(
    styling.appearance.backdropColor,
    styling.appearance.backdropOpacity
  );

  const progressPct =
    previewScreen.type === 'thankyou'
      ? 100
      : Math.round(((currentQIndex + 1) / Math.max(1, questions.length)) * 100);

  return (
    <div className="flex flex-col h-full w-full items-center justify-between py-4 px-4 overflow-y-auto studio-scroll">
      {/* Top Preview Toolbar */}
      <div className="flex w-full max-w-[440px] flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-[12px] font-semibold text-slate-700">
            Mobile Preview
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoSync(!autoSync)}
            title={
              autoSync
                ? 'Preview follows the section you edit'
                : 'Preview screen is locked'
            }
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors ${
              autoSync
                ? 'border-brand-200 bg-brand-50 text-brand-700'
                : 'border-slate-200 bg-white text-slate-500 hover:text-slate-800'
            }`}
          >
            {autoSync ? (
              <Unlock className="h-3 w-3" />
            ) : (
              <Lock className="h-3 w-3" />
            )}
            {autoSync ? 'Auto-sync' : 'Pinned'}
          </button>

          <button
            type="button"
            onClick={replaySurvey}
            title={
              styling.appearance.delaySeconds > 0
                ? `Replay survey with ${styling.appearance.delaySeconds}s delay`
                : 'Restart survey preview'
            }
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:border-brand-300 hover:text-brand-600 transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
            Replay
            {styling.appearance.delaySeconds > 0 && (
              <span className="text-[10px] text-brand-600">
                ({styling.appearance.delaySeconds}s)
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Realistic Mobile Device Frame */}
      <div className="relative flex flex-col items-center my-auto">
        <div className="relative w-[312px] h-[610px] xl:w-[328px] xl:h-[648px] rounded-[46px] bg-slate-900 p-[11px] shadow-phone ring-1 ring-slate-700/60">
          {/* Side hardware buttons */}
          <span className="absolute -left-[3px] top-[120px] h-7 w-[3px] rounded-l bg-slate-700" />
          <span className="absolute -left-[3px] top-[166px] h-12 w-[3px] rounded-l bg-slate-700" />
          <span className="absolute -left-[3px] top-[224px] h-12 w-[3px] rounded-l bg-slate-700" />
          <span className="absolute -right-[3px] top-[176px] h-16 w-[3px] rounded-r bg-slate-700" />

          {/* Screen viewport */}
          <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[36px] bg-gradient-to-b from-indigo-50 via-white to-slate-100">
            {/* Dynamic Island & Status Bar */}
            <div className="relative z-20 flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold text-slate-800">
              <span>9:41</span>
              <div className="absolute left-1/2 top-2.5 h-[22px] w-[88px] -translate-x-1/2 rounded-full bg-slate-950" />
              <div className="flex items-center gap-1.5">
                <Signal className="h-3 w-3" />
                <Wifi className="h-3 w-3" />
                <BatteryMedium className="h-3.5 w-3.5" />
              </div>
            </div>

            {/* Simulated Host App Behind Backdrop */}
            <div className="relative flex-1 overflow-hidden">
              <div className="px-4 pt-3 space-y-3 opacity-80 select-none pointer-events-none">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-xl bg-brand-600/90" />
                    <div>
                      <div className="h-2.5 w-20 rounded bg-slate-300" />
                      <div className="h-2 w-14 rounded bg-slate-200 mt-1" />
                    </div>
                  </div>
                  <div className="h-7 w-7 rounded-full bg-slate-200" />
                </div>

                <div className="rounded-2xl bg-white p-3.5 shadow-sm border border-slate-100 space-y-2">
                  <div className="h-3 w-2/3 rounded bg-slate-200" />
                  <div className="h-2.5 w-full rounded bg-slate-100" />
                  <div className="h-2.5 w-4/5 rounded bg-slate-100" />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="h-24 rounded-2xl bg-white border border-slate-100 shadow-sm p-3 flex flex-col justify-between">
                    <div className="h-6 w-6 rounded-lg bg-indigo-100" />
                    <div className="h-2.5 w-16 rounded bg-slate-200" />
                  </div>
                  <div className="h-24 rounded-2xl bg-white border border-slate-100 shadow-sm p-3 flex flex-col justify-between">
                    <div className="h-6 w-6 rounded-lg bg-emerald-100" />
                    <div className="h-2.5 w-14 rounded bg-slate-200" />
                  </div>
                </div>

                <div className="h-36 rounded-2xl bg-white border border-slate-100 shadow-sm p-3 space-y-2.5">
                  <div className="h-2.5 w-1/3 rounded bg-slate-200" />
                  <div className="flex items-end gap-2 h-20 pt-2">
                    <div className="flex-1 rounded-t bg-slate-100 h-10" />
                    <div className="flex-1 rounded-t bg-indigo-100 h-16" />
                    <div className="flex-1 rounded-t bg-slate-100 h-12" />
                    <div className="flex-1 rounded-t bg-indigo-200 h-20" />
                    <div className="flex-1 rounded-t bg-slate-100 h-14" />
                  </div>
                </div>
              </div>

              {/* Backdrop + Survey Overlay */}
              {!dismissed && !delayWaiting && (
                <div
                  style={{ backgroundColor: backdropRgba }}
                  className="absolute inset-0 z-10 flex items-center justify-center p-3.5 transition-colors duration-200"
                >
                  <div
                    key={`${animKey}-${previewScreen.type}-${currentQIndex}`}
                    style={{
                      backgroundColor: styling.appearance.backgroundColor,
                      borderRadius: getBorderRadiusCss(
                        styling.appearance.cornerRadius
                      ),
                    }}
                    className="relative flex max-h-[94%] w-full flex-col overflow-hidden shadow-2xl animate-survey-in"
                  >
                    {/* Top Row: Subtle Progress & Cross Button */}
                    <div className="relative flex items-start justify-end min-h-[16px]">
                      <div className="flex-1 pl-5 pt-4">
                        {previewScreen.type === 'question' &&
                          questions.length > 1 && (
                            <div className="flex items-center gap-2 pr-2">
                              <div className="h-1 flex-1 rounded-full bg-slate-200/70 overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all duration-300"
                                  style={{
                                    width: `${progressPct}%`,
                                    backgroundColor:
                                      styling.ctaButton.backgroundColor,
                                  }}
                                />
                              </div>
                              <span className="text-[10px] font-semibold text-slate-400 tabular-nums shrink-0">
                                {currentQIndex + 1}/{questions.length}
                              </span>
                            </div>
                          )}
                      </div>
                      <CrossButton
                        config={styling.crossButton}
                        onClick={() => setDismissed(true)}
                      />
                    </div>

                    {/* Scrollable Card Body */}
                    <div className="flex-1 overflow-y-auto px-5 pb-5 pt-1 studio-scroll">
                      {previewScreen.type === 'question' && currentQuestion ? (
                        <div>
                          {/* Title */}
                          <h2 style={getTypographyCss(styling.questionTitle)}>
                            {currentQuestion.title || 'Untitled Question'}
                          </h2>

                          {/* Subtitle */}
                          {currentQuestion.subtitle && (
                            <p style={getTypographyCss(styling.subtitle)}>
                              {currentQuestion.subtitle}
                            </p>
                          )}

                          {/* Options */}
                          <div
                            className={isAlternative ? 'grid grid-cols-2' : 'flex flex-col'}
                            style={{ gap: `${styling.optionList.optionSpacing}px` }}
                          >
                            {currentQuestion.options.map((opt) => {
                              const picked = (
                                selectedOptions[currentQuestion.id] ?? []
                              ).includes(opt.id);
                              const stateStyle = picked
                                ? styling.selectedOption
                                : styling.unselectedOption;

                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() =>
                                    handleToggleOption(currentQuestion.id, opt.id)
                                  }
                                  style={{
                                    minHeight: `${styling.optionList.height}px`,
                                    borderRadius: getBorderRadiusCss(
                                      styling.optionList.cornerRadius
                                    ),
                                    backgroundColor: isFilled
                                      ? picked
                                        ? stateStyle.borderColor
                                        : stateStyle.backgroundColor
                                      : stateStyle.backgroundColor,
                                    borderColor: stateStyle.borderColor,
                                    borderWidth: `${stateStyle.borderWidth}px`,
                                    borderStyle:
                                      stateStyle.borderWidth > 0 ? 'solid' : 'none',
                                    columnGap: `${styling.optionList.bulletSpacing}px`,
                                    paddingLeft: '12px',
                                    paddingRight: '12px',
                                  }}
                                  className={`flex w-full items-center transition-all duration-150 cursor-pointer hover:brightness-[0.98] active:scale-[0.99] ${
                                    isAlternative ? 'flex-col justify-center text-center py-2 gap-1.5' : ''
                                  }`}
                                >
                                  {/* Bullet indicator for Radio / Checkbox */}
                                  {(styling.optionList.layout === 'radio' ||
                                    isAlternative) && (
                                    <span
                                      style={{
                                        borderColor: picked
                                          ? styling.selectedOption.borderColor
                                          : styling.unselectedOption.borderColor,
                                      }}
                                      className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 bg-white transition-colors"
                                    >
                                      {picked && (
                                        <span
                                          style={{
                                            backgroundColor:
                                              styling.selectedOption.borderColor,
                                          }}
                                          className="h-2 w-2 rounded-full"
                                        />
                                      )}
                                    </span>
                                  )}

                                  {isCheckbox && (
                                    <span
                                      style={{
                                        borderColor: picked
                                          ? styling.selectedOption.borderColor
                                          : styling.unselectedOption.borderColor,
                                        backgroundColor: picked
                                          ? styling.selectedOption.borderColor
                                          : '#FFFFFF',
                                      }}
                                      className="flex h-4 w-4 shrink-0 items-center justify-center rounded border-2 transition-colors"
                                    >
                                      {picked && (
                                        <Check className="h-2.5 w-2.5 text-white stroke-[3]" />
                                      )}
                                    </span>
                                  )}

                                  <span
                                    style={{
                                      ...getOptionTextCss(stateStyle),
                                      color:
                                        isFilled && picked
                                          ? '#FFFFFF'
                                          : stateStyle.textColor,
                                    }}
                                    className={`flex-1 min-w-0 leading-snug break-words ${
                                      isAlternative ? 'w-full' : ''
                                    }`}
                                  >
                                    {opt.label || 'Untitled Option'}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Additional Comments */}
                          {currentQuestion.allowAdditionalComments && (
                            <div className="mt-3">
                              <textarea
                                rows={2}
                                value={comments[currentQuestion.id] ?? ''}
                                onChange={(e) =>
                                  setComments((prev) => ({
                                    ...prev,
                                    [currentQuestion.id]: e.target.value,
                                  }))
                                }
                                placeholder={
                                  currentQuestion.commentPlaceholder ||
                                  'Add additional comments...'
                                }
                                style={{
                                  borderColor:
                                    styling.additionalComment.borderColor,
                                  backgroundColor:
                                    styling.additionalComment.backgroundColor,
                                  borderWidth: `${styling.additionalComment.borderWidth}px`,
                                  borderStyle:
                                    styling.additionalComment.borderWidth > 0
                                      ? 'solid'
                                      : 'none',
                                  borderRadius: '10px',
                                  padding: '9px 11px',
                                  ...getOptionTextCss(styling.additionalComment),
                                }}
                                className="w-full resize-none focus:outline-none focus:ring-2 focus:ring-brand-200 transition-shadow"
                              />
                            </div>
                          )}

                          {/* CTA Button */}
                          <div
                            className="flex w-full"
                            style={{
                              justifyContent: getFlexJustify(
                                styling.ctaButton.alignment
                              ),
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => handleQuestionSubmit(currentQIndex)}
                              style={getButtonCss(styling.ctaButton)}
                              className="inline-flex items-center justify-center px-4 shadow-sm transition-transform active:scale-[0.98] hover:brightness-105 cursor-pointer"
                            >
                              {currentQuestion.submitButtonText || 'Submit'}
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* Thank You Page Preview */
                        <div className="flex flex-col items-center">
                          {/* Uploaded Media or Clean Default Icon */}
                          <div
                            style={{
                              margin: getMarginCss(styling.thankYou.image.margin),
                              width: `${styling.thankYou.image.width}px`,
                              height: `${styling.thankYou.image.height}px`,
                            }}
                            className="flex items-center justify-center overflow-hidden rounded-xl"
                          >
                            {thankYou.media?.type === 'image' &&
                            thankYou.media.url ? (
                              <img
                                src={thankYou.media.url}
                                alt={thankYou.media.name}
                                className="h-full w-full object-contain"
                              />
                            ) : thankYou.media?.type === 'lottie' &&
                              thankYou.media.lottieData ? (
                              <Lottie
                                animationData={thankYou.media.lottieData}
                                loop
                                autoplay
                                style={{ width: '100%', height: '100%' }}
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center rounded-full bg-emerald-50 border border-emerald-100 text-emerald-500">
                                <CheckCircle2 className="h-1/2 w-1/2" />
                              </div>
                            )}
                          </div>

                          <h2
                            className="w-full"
                            style={getTypographyCss(styling.thankYou.title)}
                          >
                            {thankYou.title || 'Thank you!'}
                          </h2>

                          <p
                            className="w-full"
                            style={getTypographyCss(styling.thankYou.subtitle)}
                          >
                            {thankYou.subtitle ||
                              'Your response has been recorded.'}
                          </p>

                          <div
                            className="flex w-full"
                            style={{
                              justifyContent: getFlexJustify(
                                styling.thankYou.button.alignment
                              ),
                            }}
                          >
                            <button
                              type="button"
                              onClick={handleThankYouAction}
                              style={getButtonCss(styling.thankYou.button)}
                              className="inline-flex items-center justify-center px-4 shadow-sm transition-transform active:scale-[0.98] hover:brightness-105 cursor-pointer"
                            >
                              {thankYou.ctaText || 'Done'}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Delay Countdown Simulation State */}
              {delayWaiting && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-900/20 backdrop-blur-[1px] p-4">
                  <div className="rounded-2xl bg-white/95 px-5 py-4 shadow-lg text-center space-y-1.5 border border-slate-100">
                    <Clock className="h-5 w-5 text-brand-600 mx-auto animate-spin" />
                    <p className="text-[12.5px] font-semibold text-slate-800">
                      Triggering in {delayRemaining.toFixed(1)}s…
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Simulating Appearance Display Delay
                    </p>
                  </div>
                </div>
              )}

              {/* Dismissed State */}
              {dismissed && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-900/15 p-5">
                  <div className="rounded-2xl bg-white px-5 py-4 shadow-lg text-center space-y-2.5 border border-slate-200/80">
                    <Sparkles className="h-5 w-5 text-slate-400 mx-auto" />
                    <p className="text-[12.5px] font-semibold text-slate-700">
                      Survey dismissed
                    </p>
                    <button
                      type="button"
                      onClick={() => setDismissed(false)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-brand-700 transition-colors"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reopen Survey
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Home Indicator */}
            <div className="flex justify-center pb-2 pt-1.5 bg-transparent">
              <div className="h-[4px] w-[112px] rounded-full bg-slate-900/25" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Screen Switcher Pills */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 max-w-[440px]">
        {questions.map((_, idx) => {
          const active =
            previewScreen.type === 'question' && previewScreen.index === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setDismissed(false);
                setPreviewScreen({ type: 'question', index: idx });
              }}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-all border ${
                active
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              Q{idx + 1}
            </button>
          );
        })}

        {thankYou.enabled && (
          <button
            type="button"
            onClick={() => {
              setDismissed(false);
              setPreviewScreen({ type: 'thankyou' });
            }}
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition-all border ${
              previewScreen.type === 'thankyou'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                : 'bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50'
            }`}
          >
            <CheckCircle2 className="h-3 w-3" />
            Thank You
          </button>
        )}
      </div>
    </div>
  );
};
