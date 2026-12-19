import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import {
  createDefaultCampaign,
  createDefaultQuestion,
  generateId,
} from '../data/defaultSurvey';
import type {
  BuilderTab,
  ContentSubSection,
  LogicCondition,
  PreviewScreen,
  SurveyCampaign,
  SurveyQuestion,
  SurveyStyling,
  ThankYouContent,
} from '../types/survey';

const STORAGE_KEY = 'appversal_survey_builder_v1';
const MAX_HISTORY = 30;

interface HistoryState {
  past: SurveyCampaign[];
  present: SurveyCampaign;
  future: SurveyCampaign[];
}

type SurveyAction =
  | { type: 'SET_NAME'; name: string }
  | { type: 'SET_NUM_PAGES'; count: number }
  | { type: 'UPDATE_QUESTION'; index: number; patch: Partial<SurveyQuestion> }
  | { type: 'ADD_OPTION'; questionIndex: number }
  | { type: 'UPDATE_OPTION'; questionIndex: number; optionId: string; label: string }
  | { type: 'DELETE_OPTION'; questionIndex: number; optionId: string }
  | { type: 'ADD_LOGIC'; questionIndex: number }
  | { type: 'UPDATE_LOGIC'; questionIndex: number; logicId: string; patch: Partial<LogicCondition> }
  | { type: 'DELETE_LOGIC'; questionIndex: number; logicId: string }
  | { type: 'UPDATE_THANK_YOU'; patch: Partial<ThankYouContent> }
  | {
      type: 'PATCH_STYLING';
      section: keyof SurveyStyling;
      value: Partial<SurveyStyling[keyof SurveyStyling]>;
    }
  | {
      type: 'PATCH_THANK_YOU_STYLING';
      subSection: keyof SurveyStyling['thankYou'];
      value: Record<string, unknown>;
    }
  | { type: 'REPLACE_CAMPAIGN'; campaign: SurveyCampaign }
  | { type: 'RESET_CAMPAIGN' }
  | { type: 'UNDO' }
  | { type: 'REDO' };

function loadInitialCampaign(): SurveyCampaign {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultCampaign();
    const parsed = JSON.parse(raw) as SurveyCampaign;
    if (
      parsed &&
      parsed.content &&
      Array.isArray(parsed.content.questions) &&
      parsed.content.questions.length > 0 &&
      parsed.styling
    ) {
      return parsed;
    }
    return createDefaultCampaign();
  } catch {
    return createDefaultCampaign();
  }
}

function applyCampaignMutation(
  state: SurveyCampaign,
  action: SurveyAction
): SurveyCampaign {
  switch (action.type) {
    case 'SET_NAME':
      return { ...state, name: action.name };

    case 'SET_NUM_PAGES': {
      const clamped = Math.max(1, Math.min(20, Math.floor(action.count) || 1));
      const current = state.content.questions;
      let nextQuestions: SurveyQuestion[];
      if (clamped > current.length) {
        const added = Array.from({ length: clamped - current.length }, (_, i) =>
          createDefaultQuestion(current.length + i)
        );
        nextQuestions = [...current, ...added];
      } else {
        nextQuestions = current.slice(0, clamped).map((q) => ({
          ...q,
          // Clamp any conditional logic jump targets that would now exceed range
          logic: q.logic.map((rule) =>
            rule.action === 'go_to_question' &&
            rule.targetQuestionIndex !== undefined &&
            rule.targetQuestionIndex >= clamped
              ? { ...rule, targetQuestionIndex: clamped - 1 }
              : rule
          ),
        }));
      }
      return {
        ...state,
        content: {
          ...state.content,
          numberOfPages: clamped,
          questions: nextQuestions,
        },
      };
    }

    case 'UPDATE_QUESTION': {
      const nextQuestions = state.content.questions.map((q, i) =>
        i === action.index ? { ...q, ...action.patch } : q
      );
      return {
        ...state,
        content: { ...state.content, questions: nextQuestions },
      };
    }

    case 'ADD_OPTION': {
      const nextQuestions = state.content.questions.map((q, i) => {
        if (i !== action.questionIndex) return q;
        return {
          ...q,
          options: [
            ...q.options,
            { id: generateId('opt'), label: `Option ${q.options.length + 1}` },
          ],
        };
      });
      return {
        ...state,
        content: { ...state.content, questions: nextQuestions },
      };
    }

    case 'UPDATE_OPTION': {
      const nextQuestions = state.content.questions.map((q, i) => {
        if (i !== action.questionIndex) return q;
        return {
          ...q,
          options: q.options.map((opt) =>
            opt.id === action.optionId ? { ...opt, label: action.label } : opt
          ),
        };
      });
      return {
        ...state,
        content: { ...state.content, questions: nextQuestions },
      };
    }

    case 'DELETE_OPTION': {
      const nextQuestions = state.content.questions.map((q, i) => {
        if (i !== action.questionIndex) return q;
        if (q.options.length <= 2) return q;
        const remaining = q.options.filter((opt) => opt.id !== action.optionId);
        return {
          ...q,
          options: remaining,
          logic: q.logic.filter((rule) => rule.optionId !== action.optionId),
        };
      });
      return {
        ...state,
        content: { ...state.content, questions: nextQuestions },
      };
    }

    case 'ADD_LOGIC': {
      const nextQuestions = state.content.questions.map((q, i) => {
        if (i !== action.questionIndex) return q;
        const defaultOptId = q.options[0]?.id ?? '';
        const defaultTarget =
          i + 1 < state.content.numberOfPages ? i + 1 : i;
        const newRule: LogicCondition = {
          id: generateId('logic'),
          optionId: defaultOptId,
          action: state.content.thankYou.enabled ? 'thank_you' : 'go_to_question',
          targetQuestionIndex: defaultTarget,
          redirectUrl: 'https://example.com',
        };
        return { ...q, logic: [...q.logic, newRule] };
      });
      return {
        ...state,
        content: { ...state.content, questions: nextQuestions },
      };
    }

    case 'UPDATE_LOGIC': {
      const nextQuestions = state.content.questions.map((q, i) => {
        if (i !== action.questionIndex) return q;
        return {
          ...q,
          logic: q.logic.map((rule) =>
            rule.id === action.logicId ? { ...rule, ...action.patch } : rule
          ),
        };
      });
      return {
        ...state,
        content: { ...state.content, questions: nextQuestions },
      };
    }

    case 'DELETE_LOGIC': {
      const nextQuestions = state.content.questions.map((q, i) => {
        if (i !== action.questionIndex) return q;
        return {
          ...q,
          logic: q.logic.filter((rule) => rule.id !== action.logicId),
        };
      });
      return {
        ...state,
        content: { ...state.content, questions: nextQuestions },
      };
    }

    case 'UPDATE_THANK_YOU':
      return {
        ...state,
        content: {
          ...state.content,
          thankYou: { ...state.content.thankYou, ...action.patch },
        },
      };

    case 'PATCH_STYLING':
      return {
        ...state,
        styling: {
          ...state.styling,
          [action.section]: {
            ...state.styling[action.section],
            ...action.value,
          },
        },
      };

    case 'PATCH_THANK_YOU_STYLING':
      return {
        ...state,
        styling: {
          ...state.styling,
          thankYou: {
            ...state.styling.thankYou,
            [action.subSection]: {
              ...state.styling.thankYou[action.subSection],
              ...action.value,
            },
          },
        },
      };

    case 'REPLACE_CAMPAIGN':
      return action.campaign;

    case 'RESET_CAMPAIGN':
      return createDefaultCampaign();

    default:
      return state;
  }
}

function historyReducer(state: HistoryState, action: SurveyAction): HistoryState {
  if (action.type === 'UNDO') {
    if (state.past.length === 0) return state;
    const previous = state.past[state.past.length - 1];
    const newPast = state.past.slice(0, -1);
    return {
      past: newPast,
      present: previous,
      future: [state.present, ...state.future].slice(0, MAX_HISTORY),
    };
  }
  if (action.type === 'REDO') {
    if (state.future.length === 0) return state;
    const next = state.future[0];
    const newFuture = state.future.slice(1);
    return {
      past: [...state.past, state.present].slice(-MAX_HISTORY),
      present: next,
      future: newFuture,
    };
  }
  const nextPresent = applyCampaignMutation(state.present, action);
  if (nextPresent === state.present) return state;
  return {
    past: [...state.past, state.present].slice(-MAX_HISTORY),
    present: nextPresent,
    future: [],
  };
}

interface SurveyContextValue {
  campaign: SurveyCampaign;
  dispatch: React.Dispatch<SurveyAction>;
  canUndo: boolean;
  canRedo: boolean;
  activeTab: BuilderTab;
  setActiveTab: (tab: BuilderTab) => void;
  contentSection: ContentSubSection;
  setContentSection: (sec: ContentSubSection) => void;
  selectedQuestionIndex: number;
  setSelectedQuestionIndex: (index: number) => void;
  previewScreen: PreviewScreen;
  setPreviewScreen: (screen: PreviewScreen) => void;
  autoSync: boolean;
  setAutoSync: (value: boolean) => void;
  updateStyling: <K extends keyof SurveyStyling>(
    section: K,
    patch: Partial<SurveyStyling[K]>
  ) => void;
  updateThankYouStyling: <K extends keyof SurveyStyling['thankYou']>(
    subSection: K,
    patch: Partial<SurveyStyling['thankYou'][K]>
  ) => void;
  exportJson: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const SurveyContext = createContext<SurveyContextValue | null>(null);

export const SurveyProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [history, dispatch] = useReducer(historyReducer, undefined, () => ({
    past: [],
    present: loadInitialCampaign(),
    future: [],
  }));

  const campaign = history.present;

  const [activeTab, setActiveTab] = useState<BuilderTab>('content');
  const [contentSection, setContentSection] = useState<ContentSubSection>('intro');
  const [selectedQuestionIndex, setSelectedQuestionIndexState] = useState<number>(0);
  const [previewScreen, setPreviewScreen] = useState<PreviewScreen>({
    type: 'question',
    index: 0,
  });
  const [autoSync, setAutoSync] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  // Persist campaign changes safely to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(campaign));
    } catch {
      // Handle quota limits (e.g., very large GIF/Lottie upload) gracefully
      try {
        const sanitized: SurveyCampaign = {
          ...campaign,
          content: {
            ...campaign.content,
            thankYou: { ...campaign.content.thankYou, media: null },
          },
          styling: {
            ...campaign.styling,
            crossButton: {
              ...campaign.styling.crossButton,
              customIconUrl: null,
              customIconName: null,
            },
          },
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitized));
      } catch {
        // Ignore storage failure
      }
    }
  }, [campaign]);

  // Keep selectedQuestionIndex and previewScreen within bounds when numberOfPages changes
  useEffect(() => {
    const maxIdx = Math.max(0, campaign.content.numberOfPages - 1);
    if (selectedQuestionIndex > maxIdx) {
      setSelectedQuestionIndexState(maxIdx);
    }
    if (previewScreen.type === 'question' && previewScreen.index > maxIdx) {
      setPreviewScreen({ type: 'question', index: maxIdx });
    }
    if (previewScreen.type === 'thankyou' && !campaign.content.thankYou.enabled) {
      setPreviewScreen({ type: 'question', index: 0 });
    }
  }, [
    campaign.content.numberOfPages,
    campaign.content.thankYou.enabled,
    previewScreen,
    selectedQuestionIndex,
  ]);

  const setSelectedQuestionIndex = useCallback(
    (index: number) => {
      setSelectedQuestionIndexState(index);
      if (autoSync) {
        setPreviewScreen({ type: 'question', index });
      }
    },
    [autoSync]
  );

  const updateStyling = useCallback(
    <K extends keyof SurveyStyling>(section: K, patch: Partial<SurveyStyling[K]>) => {
      dispatch({ type: 'PATCH_STYLING', section, value: patch });
    },
    []
  );

  const updateThankYouStyling = useCallback(
    <K extends keyof SurveyStyling['thankYou']>(
      subSection: K,
      patch: Partial<SurveyStyling['thankYou'][K]>
    ) => {
      dispatch({
        type: 'PATCH_THANK_YOU_STYLING',
        subSection,
        value: patch as Record<string, unknown>,
      });
    },
    []
  );

  const exportJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(campaign, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${campaign.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'survey-campaign'}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Campaign JSON exported successfully!');
  }, [campaign, showToast]);

  const value = useMemo<SurveyContextValue>(
    () => ({
      campaign,
      dispatch,
      canUndo: history.past.length > 0,
      canRedo: history.future.length > 0,
      activeTab,
      setActiveTab,
      contentSection,
      setContentSection,
      selectedQuestionIndex,
      setSelectedQuestionIndex,
      previewScreen,
      setPreviewScreen,
      autoSync,
      setAutoSync,
      updateStyling,
      updateThankYouStyling,
      exportJson,
      toastMessage,
      showToast,
    }),
    [
      campaign,
      history.past.length,
      history.future.length,
      activeTab,
      contentSection,
      selectedQuestionIndex,
      setSelectedQuestionIndex,
      previewScreen,
      autoSync,
      updateStyling,
      updateThankYouStyling,
      exportJson,
      toastMessage,
      showToast,
    ]
  );

  return <SurveyContext.Provider value={value}>{children}</SurveyContext.Provider>;
};

export function useSurvey(): SurveyContextValue {
  const ctx = useContext(SurveyContext);
  if (!ctx) {
    throw new Error('useSurvey must be used inside SurveyProvider');
  }
  return ctx;
}
