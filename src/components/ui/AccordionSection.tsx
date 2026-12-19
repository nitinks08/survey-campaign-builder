import React from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionSectionProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  badge?: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  headerAction?: React.ReactNode;
}

export const AccordionSection: React.FC<AccordionSectionProps> = ({
  title,
  subtitle,
  icon,
  badge,
  isOpen,
  onToggle,
  children,
  headerAction,
}) => {
  return (
    <div
      className={`rounded-xl border transition-all duration-150 bg-white ${
        isOpen
          ? 'border-brand-200 shadow-sm ring-1 ring-brand-100/70'
          : 'border-slate-200/90 hover:border-slate-300 shadow-panel'
      }`}
    >
      <div className="flex items-center justify-between px-4 py-3 select-none">
        <button
          type="button"
          onClick={onToggle}
          className="flex flex-1 items-center gap-3 text-left min-w-0"
        >
          {icon && (
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                isOpen
                  ? 'bg-brand-50 text-brand-600'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              {icon}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[13.5px] font-semibold text-slate-800 truncate">
                {title}
              </span>
              {badge && (
                <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[10.5px] font-medium text-slate-600">
                  {badge}
                </span>
              )}
            </div>
            {subtitle && (
              <p className="text-[11.5px] text-slate-500 truncate mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
        </button>

        <div className="flex items-center gap-2 ml-2 shrink-0">
          {headerAction}
          <button
            type="button"
            onClick={onToggle}
            aria-label={isOpen ? `Collapse ${title}` : `Expand ${title}`}
            className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                isOpen ? 'rotate-180 text-brand-600' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-slate-100 px-4 py-4 space-y-4 animate-fade-in">
          {children}
        </div>
      )}
    </div>
  );
};
