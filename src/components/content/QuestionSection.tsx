import React from 'react';
import {
  GitBranch,
  ListChecks,
  MessageSquareText,
  MousePointerClick,
  Plus,
  Trash2,
} from 'lucide-react';
import { useSurvey } from '../../context/SurveyContext';
import type { LogicActionType } from '../../types/survey';
import { ToggleSwitch } from '../ui/ToggleSwitch';

export const QuestionSection: React.FC = () => {
  const {
    campaign,
    dispatch,
    selectedQuestionIndex,
    setSelectedQuestionIndex,
  } = useSurvey();

  const { questions, thankYou } = campaign.content;
  const safeIndex = Math.min(selectedQuestionIndex, questions.length - 1);
  const question = questions[safeIndex];

  if (!question) return null;

  const canDeleteOption = question.options.length > 2;

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Dynamic Question Page Switcher */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 studio-scroll">
        {questions.map((q, idx) => (
          <button
            key={q.id}
            type="button"
            onClick={() => setSelectedQuestionIndex(idx)}
            className={`shrink-0 rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-all border ${
              idx === safeIndex
                ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300 hover:text-brand-600'
            }`}
          >
            Question {idx + 1}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            dispatch({ type: 'SET_NUM_PAGES', count: questions.length + 1 });
            setSelectedQuestionIndex(questions.length);
          }}
          title="Add a new question page"
          className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-2.5 py-1.5 text-[11.5px] font-medium text-slate-500 hover:border-brand-400 hover:text-brand-600 hover:bg-brand-50/40 transition-all"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Page
        </button>
      </div>

      {/* Title & Subtitle */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-panel space-y-3.5">
        <div className="flex items-center justify-between">
          <h3 className="text-[13.5px] font-semibold text-slate-800">
            Question {safeIndex + 1} Content
          </h3>
          <span className="text-[11px] font-medium text-slate-400">
            Page {safeIndex + 1} of {questions.length}
          </span>
        </div>

        <div className="space-y-1.5">
          <label className="block text-[12px] font-medium text-slate-700">
            Question Title
          </label>
          <input
            type="text"
            value={question.title}
            onChange={(e) =>
              dispatch({
                type: 'UPDATE_QUESTION',
                index: safeIndex,
                patch: { title: e.target.value },
              })
            }
            placeholder="Enter your question title..."
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-[12px] font-medium text-slate-700">
            Subtitle / Description
          </label>
          <textarea
            rows={2}
            value={question.subtitle}
            onChange={(e) =>
              dispatch({
                type: 'UPDATE_QUESTION',
                index: safeIndex,
                patch: { subtitle: e.target.value },
              })
            }
            placeholder="Add helpful context for respondents..."
            className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </div>
      </div>

      {/* Options */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-panel space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ListChecks className="h-4 w-4 text-brand-600" />
            <h4 className="text-[13px] font-semibold text-slate-800">Options</h4>
          </div>
          <span className="text-[11px] text-slate-400">
            {question.options.length} total (min 2)
          </span>
        </div>

        <div className="space-y-2">
          {question.options.map((opt, optIdx) => (
            <div key={opt.id} className="flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[11px] font-semibold text-slate-500">
                {optIdx + 1}
              </span>
              <input
                type="text"
                value={opt.label}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_OPTION',
                    questionIndex: safeIndex,
                    optionId: opt.id,
                    label: e.target.value,
                  })
                }
                placeholder={`Option ${optIdx + 1}`}
                className="flex-1 min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[12.5px] text-slate-800 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              />
              <button
                type="button"
                disabled={!canDeleteOption}
                onClick={() =>
                  dispatch({
                    type: 'DELETE_OPTION',
                    questionIndex: safeIndex,
                    optionId: opt.id,
                  })
                }
                title={
                  canDeleteOption
                    ? 'Delete option'
                    : 'Minimum 2 options required'
                }
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-transparent text-slate-400 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400 disabled:cursor-not-allowed transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            dispatch({ type: 'ADD_OPTION', questionIndex: safeIndex })
          }
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-brand-300 bg-brand-50/40 px-3 py-2 text-[12.5px] font-medium text-brand-700 hover:bg-brand-50 hover:border-brand-400 transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Option
        </button>
      </div>

      {/* Additional Comments */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-panel space-y-3">
        <div className="flex items-center gap-2">
          <MessageSquareText className="h-4 w-4 text-brand-600" />
          <h4 className="text-[13px] font-semibold text-slate-800 flex-1">
            Additional Comments
          </h4>
          <ToggleSwitch
            checked={question.allowAdditionalComments}
            onChange={(allowAdditionalComments) =>
              dispatch({
                type: 'UPDATE_QUESTION',
                index: safeIndex,
                patch: { allowAdditionalComments },
              })
            }
            size="sm"
          />
        </div>

        {question.allowAdditionalComments && (
          <div className="space-y-1.5 pt-1 animate-fade-in">
            <label className="block text-[11.5px] font-medium text-slate-600">
              Placeholder Text
            </label>
            <input
              type="text"
              value={question.commentPlaceholder}
              onChange={(e) =>
                dispatch({
                  type: 'UPDATE_QUESTION',
                  index: safeIndex,
                  patch: { commentPlaceholder: e.target.value },
                })
              }
              placeholder="Write placeholder text..."
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[12.5px] text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
        )}
      </div>

      {/* Conditional Logic */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-panel space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GitBranch className="h-4 w-4 text-brand-600" />
            <div>
              <h4 className="text-[13px] font-semibold text-slate-800">
                Conditional Logic
              </h4>
              <p className="text-[11px] text-slate-400">
                Redirect or branch when a specific option is selected
              </p>
            </div>
          </div>
        </div>

        {question.logic.length === 0 ? (
          <div className="rounded-lg bg-slate-50 border border-slate-100 px-3 py-3 text-center text-[11.5px] text-slate-500">
            No conditions yet. Add a condition to control flow dynamically in the live preview.
          </div>
        ) : (
          <div className="space-y-2.5">
            {question.logic.map((rule) => (
              <div
                key={rule.id}
                className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-semibold uppercase tracking-wide text-slate-500">
                    When user selects
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      dispatch({
                        type: 'DELETE_LOGIC',
                        questionIndex: safeIndex,
                        logicId: rule.id,
                      })
                    }
                    className="text-slate-400 hover:text-rose-600 transition-colors"
                    title="Remove condition"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <select
                  value={rule.optionId}
                  onChange={(e) =>
                    dispatch({
                      type: 'UPDATE_LOGIC',
                      questionIndex: safeIndex,
                      logicId: rule.id,
                      patch: { optionId: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[12px] text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                >
                  {question.options.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label || '(Untitled option)'}
                    </option>
                  ))}
                </select>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <select
                    value={rule.action}
                    onChange={(e) =>
                      dispatch({
                        type: 'UPDATE_LOGIC',
                        questionIndex: safeIndex,
                        logicId: rule.id,
                        patch: { action: e.target.value as LogicActionType },
                      })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[12px] text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                  >
                    <option value="next_question">Go to Next Question</option>
                    <option value="go_to_question">Jump to Question…</option>
                    {thankYou.enabled && (
                      <option value="thank_you">Skip to Thank You</option>
                    )}
                    <option value="redirect_url">Redirect to URL</option>
                  </select>

                  {rule.action === 'go_to_question' && (
                    <select
                      value={rule.targetQuestionIndex ?? 0}
                      onChange={(e) =>
                        dispatch({
                          type: 'UPDATE_LOGIC',
                          questionIndex: safeIndex,
                          logicId: rule.id,
                          patch: { targetQuestionIndex: Number(e.target.value) },
                        })
                      }
                      className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[12px] text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                    >
                      {questions.map((_, qIdx) => (
                        <option key={qIdx} value={qIdx}>
                          Question {qIdx + 1}
                        </option>
                      ))}
                    </select>
                  )}

                  {rule.action === 'redirect_url' && (
                    <input
                      type="url"
                      value={rule.redirectUrl ?? ''}
                      onChange={(e) =>
                        dispatch({
                          type: 'UPDATE_LOGIC',
                          questionIndex: safeIndex,
                          logicId: rule.id,
                          patch: { redirectUrl: e.target.value },
                        })
                      }
                      placeholder="https://..."
                      className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[12px] text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() =>
            dispatch({ type: 'ADD_LOGIC', questionIndex: safeIndex })
          }
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] font-medium text-slate-700 hover:border-brand-300 hover:text-brand-600 transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Condition
        </button>
      </div>

      {/* Submit Button Text */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-panel space-y-2">
        <div className="flex items-center gap-2">
          <MousePointerClick className="h-4 w-4 text-brand-600" />
          <label className="text-[13px] font-semibold text-slate-800">
            Submit Button
          </label>
        </div>
        <div className="space-y-1.5">
          <label className="block text-[11.5px] font-medium text-slate-600">
            Button Text
          </label>
          <input
            type="text"
            value={question.submitButtonText}
            onChange={(e) =>
              dispatch({
                type: 'UPDATE_QUESTION',
                index: safeIndex,
                patch: { submitButtonText: e.target.value },
              })
            }
            placeholder="e.g., Continue or Submit"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-800 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </div>
      </div>
    </div>
  );
};
