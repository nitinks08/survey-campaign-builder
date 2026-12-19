import React from 'react';
import { CheckCircle2, FileText, Layers } from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';
import type { ContentSubSection } from '../../types/survey';
import { IntroSection } from './IntroSection';
import { QuestionSection } from './QuestionSection';
import { ThankYouSection } from './ThankYouSection';

export const ContentPanel: React.FC = () => {
  const {
    campaign,
    contentSection,
    setContentSection,
    autoSync,
    setPreviewScreen,
    selectedQuestionIndex,
  } = useSurvey();

  const items: { id: ContentSubSection; label: string; icon: React.ReactNode; badge?: string }[] = [
    {
      id: 'intro',
      label: 'Introduction',
      icon: <Layers className="h-3.5 w-3.5" />,
    },
    {
      id: 'questions',
      label: 'Questions',
      icon: <FileText className="h-3.5 w-3.5" />,
      badge: String(campaign.content.numberOfPages),
    },
    {
      id: 'thankyou',
      label: 'Thank You',
      icon: <CheckCircle2 className="h-3.5 w-3.5" />,
      badge: campaign.content.thankYou.enabled ? 'On' : 'Off',
    },
  ];

  const handleSelectSection = (id: ContentSubSection) => {
    setContentSection(id);
    if (!autoSync) return;
    if (id === 'thankyou' && campaign.content.thankYou.enabled) {
      setPreviewScreen({ type: 'thankyou' });
    } else if (id === 'questions') {
      setPreviewScreen({
        type: 'question',
        index: Math.min(selectedQuestionIndex, campaign.content.numberOfPages - 1),
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100/90 p-1 border border-slate-200/70">
        {items.map((item) => {
          const active = contentSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectSection(item.id)}
              className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[12px] font-semibold transition-all ${
                active
                  ? 'bg-white text-brand-700 shadow-sm ring-1 ring-slate-200/80'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {item.icon}
              <span className="truncate">{item.label}</span>
              {item.badge && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[9.5px] font-bold leading-none ${
                    active
                      ? 'bg-brand-50 text-brand-600'
                      : 'bg-slate-200/80 text-slate-500'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {contentSection === 'intro' && <IntroSection />}
      {contentSection === 'questions' && <QuestionSection />}
      {contentSection === 'thankyou' && <ThankYouSection />}
    </div>
  );
};
