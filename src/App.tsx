import React, { useState } from 'react';
import { CheckCircle2, FileEdit, Paintbrush } from 'lucide-react';
import { ContentPanel } from './components/content/ContentPanel';
import { TopHeader } from './components/layout/TopHeader';
import { LiveMobilePreview } from './components/preview/LiveMobilePreview';
import { StylingPanel } from './components/styling/StylingPanel';
import { SurveyProvider, useSurvey } from './context/SurveyContext';

const BuilderWorkspace: React.FC = () => {
  const { activeTab, setActiveTab, toastMessage } = useSurvey();
  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-50">
      <TopHeader mobileView={mobileView} setMobileView={setMobileView} />

      <main className="flex flex-1 min-h-0 overflow-hidden">
        {/* Left Configuration Studio */}
        <section
          className={`flex flex-col w-full lg:w-[48%] xl:w-[45%] 2xl:w-[42%] max-w-full border-r border-slate-200/90 bg-slate-50/70 ${
            mobileView === 'preview' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          {/* Primary Tabs: Content | Styling */}
          <div className="shrink-0 border-b border-slate-200/80 bg-white px-4 lg:px-5 pt-3">
            <div className="flex gap-6">
              <button
                type="button"
                onClick={() => setActiveTab('content')}
                className={`relative flex items-center gap-2 pb-3 text-[13.5px] font-semibold transition-colors ${
                  activeTab === 'content'
                    ? 'text-brand-600'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <FileEdit className="h-4 w-4" />
                Content
                {activeTab === 'content' && (
                  <span className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-t-full bg-brand-600" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('styling')}
                className={`relative flex items-center gap-2 pb-3 text-[13.5px] font-semibold transition-colors ${
                  activeTab === 'styling'
                    ? 'text-brand-600'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Paintbrush className="h-4 w-4" />
                Styling
                {activeTab === 'styling' && (
                  <span className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-t-full bg-brand-600" />
                )}
              </button>
            </div>
          </div>

          {/* Scrollable Form Controls */}
          <div className="flex-1 overflow-y-auto px-4 lg:px-5 py-4 studio-scroll">
            <div className="mx-auto max-w-[620px]">
              {activeTab === 'content' ? <ContentPanel /> : <StylingPanel />}
            </div>
          </div>
        </section>

        {/* Right Live Mobile Preview Stage */}
        <section
          className={`flex-1 min-w-0 preview-grid-bg ${
            mobileView === 'editor' ? 'hidden lg:flex' : 'flex'
          }`}
        >
          <LiveMobilePreview />
        </section>
      </main>

      {/* Subtle Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 animate-fade-in">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-[12.5px] font-medium text-white shadow-xl ring-1 ring-white/10">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <SurveyProvider>
      <BuilderWorkspace />
    </SurveyProvider>
  );
}
