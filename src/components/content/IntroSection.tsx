import React from 'react';
import { ArrowRight, CheckCircle2, Layers, Minus, Plus } from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';

const QUICK_COUNTS = [1, 2, 3, 5];

export const IntroSection: React.FC = () => {
  const {
    campaign,
    dispatch,
    setContentSection,
    setSelectedQuestionIndex,
    setPreviewScreen,
    autoSync,
  } = useSurvey();

  const { numberOfPages, questions, thankYou } = campaign.content;

  const setPages = (count: number) => {
    dispatch({ type: 'SET_NUM_PAGES', count });
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-panel space-y-4">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
            <Layers className="h-[18px] w-[18px]" />
          </div>
          <div>
            <h3 className="text-[14px] font-semibold text-slate-900">
              Survey Structure
            </h3>
            <p className="text-[12px] text-slate-500 mt-0.5 leading-relaxed">
              Specify the number of survey pages. Each page creates a dynamic question section automatically.
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-[12px] font-medium text-slate-700">
            Campaign Name
          </label>
          <input
            type="text"
            value={campaign.name}
            onChange={(e) => dispatch({ type: 'SET_NAME', name: e.target.value })}
            placeholder="e.g., Post-Purchase NPS Survey"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100 transition-all"
          />
        </div>

        <div className="rounded-xl border border-brand-100 bg-gradient-to-br from-brand-50/60 to-white p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <label className="block text-[12.5px] font-semibold text-slate-800">
                Number of Survey Pages
              </label>
              <span className="text-[11px] text-slate-500">
                Min 1 · Max 20 pages (1 page = 1 question)
              </span>
            </div>

            <div className="flex items-center rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden">
              <button
                type="button"
                onClick={() => setPages(numberOfPages - 1)}
                disabled={numberOfPages <= 1}
                aria-label="Decrease survey pages"
                className="flex h-9 w-9 items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <input
                type="number"
                min={1}
                max={20}
                value={numberOfPages}
                onChange={(e) => setPages(Number(e.target.value))}
                className="h-9 w-12 border-x border-slate-200 text-center text-[13.5px] font-semibold text-slate-900 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setPages(numberOfPages + 1)}
                disabled={numberOfPages >= 20}
                aria-label="Increase survey pages"
                className="flex h-9 w-9 items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-medium text-slate-500 mr-1">
              Quick preset:
            </span>
            {QUICK_COUNTS.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPages(n)}
                className={`rounded-md px-2.5 py-1 text-[11.5px] font-medium transition-all ${
                  numberOfPages === n
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-brand-300 hover:text-brand-600'
                }`}
              >
                {n} {n === 1 ? 'Page' : 'Pages'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Flow Map */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-panel space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-[12.5px] font-semibold text-slate-800">
            Generated Survey Flow
          </h4>
          <span className="text-[11px] font-medium text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">
            {numberOfPages} {numberOfPages === 1 ? 'Question' : 'Questions'}
            {thankYou.enabled ? ' + Thank You' : ''}
          </span>
        </div>

        <div className="space-y-2">
          {questions.map((q, idx) => (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                setSelectedQuestionIndex(idx);
                setContentSection('questions');
              }}
              className="group flex w-full items-center gap-3 rounded-lg border border-slate-200/80 bg-slate-50/50 px-3 py-2.5 text-left hover:border-brand-300 hover:bg-brand-50/40 transition-all"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white border border-slate-200 text-[11px] font-bold text-slate-700 group-hover:border-brand-300 group-hover:text-brand-600">
                {idx + 1}
              </span>
              <div className="min-w-0 flex-1">
                <span className="block text-[12.5px] font-medium text-slate-800 truncate">
                  {q.title || `Question ${idx + 1}`}
                </span>
                <span className="block text-[11px] text-slate-400">
                  {q.options.length} options
                  {q.allowAdditionalComments ? ' · Comments on' : ''}
                  {q.logic.length > 0 ? ` · ${q.logic.length} logic rule${q.logic.length > 1 ? 's' : ''}` : ''}
                </span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-slate-300 group-hover:text-brand-500 group-hover:translate-x-0.5 transition-all" />
            </button>
          ))}

          {thankYou.enabled && (
            <button
              type="button"
              onClick={() => {
                setContentSection('thankyou');
                if (autoSync) setPreviewScreen({ type: 'thankyou' });
              }}
              className="group flex w-full items-center gap-3 rounded-lg border border-emerald-200/80 bg-emerald-50/50 px-3 py-2.5 text-left hover:border-emerald-300 hover:bg-emerald-50 transition-all"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <span className="block text-[12.5px] font-medium text-emerald-900 truncate">
                  {thankYou.title || 'Thank You Page'}
                </span>
                <span className="block text-[11px] text-emerald-600">
                  Optional ending screen · Click to configure
                </span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-emerald-400 group-hover:translate-x-0.5 transition-all" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
