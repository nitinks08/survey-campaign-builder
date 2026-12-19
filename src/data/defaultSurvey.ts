import { SurveyCampaign, SurveyQuestion } from '../types/survey';

export const FONT_OPTIONS = [
  { label: 'Inter', value: "'Inter', sans-serif" },
  { label: 'Plus Jakarta Sans', value: "'Plus Jakarta Sans', sans-serif" },
  { label: 'DM Sans', value: "'DM Sans', sans-serif" },
  { label: 'Poppins', value: "'Poppins', sans-serif" },
  { label: 'Roboto', value: "'Roboto', sans-serif" },
  { label: 'Playfair Display', value: "'Playfair Display', serif" },
  { label: 'Merriweather', value: "'Merriweather', serif" },
  { label: 'JetBrains Mono', value: "'JetBrains Mono', monospace" },
  { label: 'System UI', value: 'system-ui, -apple-system, sans-serif' },
];

export const FONT_WEIGHT_OPTIONS = [
  { label: 'Light (300)', value: 300 },
  { label: 'Regular (400)', value: 400 },
  { label: 'Medium (500)', value: 500 },
  { label: 'SemiBold (600)', value: 600 },
  { label: 'Bold (700)', value: 700 },
  { label: 'ExtraBold (800)', value: 800 },
];

export const generateId = (prefix = 'id'): string =>
  `${prefix}_${Math.random().toString(36).slice(2, 9)}_${Date.now().toString(36)}`;

export const createDefaultQuestion = (index: number): SurveyQuestion => ({
  id: generateId('q'),
  title:
    index === 0
      ? 'How satisfied are you with your experience today?'
      : index === 1
      ? 'Which feature do you value the most?'
      : `Question ${index + 1}: Share your thoughts with us`,
  subtitle:
    index === 0
      ? 'Your honest feedback helps us build a better product for everyone.'
      : index === 1
      ? 'Select the option that best matches your workflow.'
      : 'Choose the answer that best describes your experience.',
  options:
    index === 0
      ? [
          { id: generateId('opt'), label: 'Extremely satisfied' },
          { id: generateId('opt'), label: 'Somewhat satisfied' },
          { id: generateId('opt'), label: 'Neutral' },
          { id: generateId('opt'), label: 'Needs improvement' },
        ]
      : index === 1
      ? [
          { id: generateId('opt'), label: 'Fast & intuitive interface' },
          { id: generateId('opt'), label: 'Real-time live previews' },
          { id: generateId('opt'), label: 'Custom branding & styling' },
          { id: generateId('opt'), label: 'Conditional logic flows' },
        ]
      : [
          { id: generateId('opt'), label: 'Option 1' },
          { id: generateId('opt'), label: 'Option 2' },
        ],
  allowAdditionalComments: index === 0,
  commentPlaceholder: 'Tell us more about your answer (optional)...',
  submitButtonText: index === 0 ? 'Continue' : 'Submit Feedback',
  logic: [],
});

export const createDefaultCampaign = (): SurveyCampaign => {
  const q1 = createDefaultQuestion(0);
  const q2 = createDefaultQuestion(1);
  q1.logic = [
    {
      id: generateId('logic'),
      optionId: q1.options[3].id,
      action: 'go_to_question',
      targetQuestionIndex: 1,
    },
  ];

  return {
    name: 'Product Experience Survey',
    content: {
      numberOfPages: 2,
      questions: [q1, q2],
      thankYou: {
        enabled: true,
        media: null,
        title: 'Thank you for your feedback!',
        subtitle:
          'We truly appreciate you taking a moment to help us improve your experience.',
        ctaText: 'Back to App',
        redirectType: 'url',
        redirectUrl: 'https://example.com',
      },
    },
    styling: {
      appearance: {
        backgroundColor: '#FFFFFF',
        cornerRadius: {
          topLeft: 24,
          topRight: 24,
          bottomLeft: 24,
          bottomRight: 24,
        },
        delaySeconds: 0,
        backdropColor: '#0F172A',
        backdropOpacity: 50,
      },
      questionTitle: {
        color: '#0F172A',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: 19,
        fontWeight: 500,
        fontStyle: { bold: true, italic: false, underline: false },
        alignment: 'left',
        margin: { top: 6, right: 0, bottom: 6, left: 0 },
      },
      subtitle: {
        color: '#64748B',
        fontFamily: "'Inter', sans-serif",
        fontSize: 13,
        fontWeight: 400,
        fontStyle: { bold: false, italic: false, underline: false },
        alignment: 'left',
        margin: { top: 0, right: 0, bottom: 16, left: 0 },
      },
      optionList: {
        layout: 'radio',
        height: 46,
        bulletSpacing: 12,
        optionSpacing: 9,
        cornerRadius: {
          topLeft: 12,
          topRight: 12,
          bottomLeft: 12,
          bottomRight: 12,
        },
      },
      selectedOption: {
        borderColor: '#4F46E5',
        textColor: '#312E81',
        backgroundColor: '#EEF2FF',
        borderWidth: 2,
        fontFamily: "'Inter', sans-serif",
        fontSize: 13.5,
        fontWeight: 600,
        fontStyle: { bold: false, italic: false, underline: false },
        alignment: 'left',
      },
      unselectedOption: {
        borderColor: '#E2E8F0',
        textColor: '#334155',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        fontFamily: "'Inter', sans-serif",
        fontSize: 13.5,
        fontWeight: 500,
        fontStyle: { bold: false, italic: false, underline: false },
        alignment: 'left',
      },
      additionalComment: {
        borderColor: '#CBD5E1',
        textColor: '#1E293B',
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        fontFamily: "'Inter', sans-serif",
        fontSize: 13,
        fontWeight: 400,
        fontStyle: { bold: false, italic: false, underline: false },
        alignment: 'left',
      },
      ctaButton: {
        fullWidth: true,
        borderColor: '#4F46E5',
        textColor: '#FFFFFF',
        backgroundColor: '#4F46E5',
        fontFamily: "'Inter', sans-serif",
        fontSize: 14,
        fontStyle: { bold: true, italic: false, underline: false },
        height: 46,
        width: 180,
        borderWidth: 0,
        cornerRadius: {
          topLeft: 12,
          topRight: 12,
          bottomLeft: 12,
          bottomRight: 12,
        },
        alignment: 'center',
        margin: { top: 14, right: 0, bottom: 0, left: 0 },
      },
      crossButton: {
        enabled: true,
        preset: 'circle-filled',
        customIconUrl: null,
        customIconName: null,
        crossColor: '#475569',
        fillColor: '#F1F5F9',
        strokeColor: '#E2E8F0',
        size: 30,
        margin: { top: 12, right: 12, bottom: 0, left: 0 },
      },
      thankYou: {
        title: {
          color: '#0F172A',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 21,
          fontWeight: 500,
          fontStyle: { bold: true, italic: false, underline: false },
          alignment: 'center',
          margin: { top: 12, right: 0, bottom: 8, left: 0 },
        },
        subtitle: {
          color: '#64748B',
          fontFamily: "'Inter', sans-serif",
          fontSize: 13.5,
          fontWeight: 400,
          fontStyle: { bold: false, italic: false, underline: false },
          alignment: 'center',
          margin: { top: 0, right: 8, bottom: 20, left: 8 },
        },
        image: {
          width: 112,
          height: 112,
          margin: { top: 16, right: 0, bottom: 8, left: 0 },
        },
        button: {
          fullWidth: true,
          borderColor: '#4F46E5',
          textColor: '#FFFFFF',
          backgroundColor: '#4F46E5',
          fontFamily: "'Inter', sans-serif",
          fontSize: 14,
          fontStyle: { bold: true, italic: false, underline: false },
          height: 46,
          width: 180,
          borderWidth: 0,
          cornerRadius: {
            topLeft: 12,
            topRight: 12,
            bottomLeft: 12,
            bottomRight: 12,
          },
          alignment: 'center',
          margin: { top: 4, right: 0, bottom: 4, left: 0 },
        },
      },
    },
  };
};
