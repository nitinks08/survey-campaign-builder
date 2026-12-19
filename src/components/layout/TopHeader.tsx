import React from 'react';
import {
  Download,
  Eye,
  PenTool,
  Redo2,
  RotateCcw,
  SlidersHorizontal,
  Undo2,
} from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';

interface TopHeaderProps {
  mobileView: 'editor' | 'preview';
  setMobileView: (view: 'editor' | 'preview') => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  mobileView,
  setMobileView,
}) => {
  const {
    campaign,
    dispatch,
    canUndo,
    canRedo,
    exportJson,
    showToast,
  } = useSurvey();

  const handleReset = () => {
    if (window.confirm('Reset all content and styling to default values?')) {
      dispatch({ type: 'RESET_CAMPAIGN' });
      showToast('Campaign reset to defaults');
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm px-4 lg:px-5">
      {/* Left Brand */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-600 to-indigo-700 text-white shadow-sm">
          <SlidersHorizontal className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <h1 className="text-[14px] font-bold tracking-tight text-slate-900 truncate">
            Survey Campaign Builder
          </h1>
          <p className="hidden sm:block text-[11px] text-slate-400 truncate -mt-0.5">
            {campaign.name || 'Untitled Campaign'}
          </p>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-1.5 shrink-0">
        {/* Mobile/Tablet View Switcher */}
        <div className="flex lg:hidden rounded-lg border border-slate-200 bg-slate-100 p-0.5 mr-1">
          <button
            type="button"
            onClick={() => setMobileView('editor')}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11.5px] font-semibold transition-all ${
              mobileView === 'editor'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500'
            }`}
          >
            <PenTool className="h-3 w-3" />
            Edit
          </button>
          <button
            type="button"
            onClick={() => setMobileView('preview')}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11.5px] font-semibold transition-all ${
              mobileView === 'preview'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500'
            }`}
          >
            <Eye className="h-3 w-3" />
            Preview
          </button>
        </div>

        <div className="hidden sm:flex items-center rounded-lg border border-slate-200 bg-white overflow-hidden">
          <button
            type="button"
            disabled={!canUndo}
            onClick={() => dispatch({ type: 'UNDO' })}
            title="Undo (previous change)"
            className="flex h-8 w-8 items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          >
            <Undo2 className="h-3.5 w-3.5" />
          </button>
          <span className="h-4 w-px bg-slate-200" />
          <button
            type="button"
            disabled={!canRedo}
            onClick={() => dispatch({ type: 'REDO' })}
            title="Redo (next change)"
            className="flex h-8 w-8 items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          >
            <Redo2 className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          title="Reset campaign to defaults"
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-[12px] font-medium text-slate-600 hover:border-slate-300 hover:text-slate-900 transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Reset</span>
        </button>

        <button
          type="button"
          onClick={exportJson}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-brand-600 px-3 text-[12px] font-semibold text-white shadow-sm hover:bg-brand-700 active:scale-[0.98] transition-all"
        >
          <Download className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Export JSON</span>
        </button>
      </div>
    </header>
  );
};
