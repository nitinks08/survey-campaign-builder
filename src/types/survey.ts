export type TextAlignment = 'left' | 'center' | 'right';

export interface FontStyleFlags {
  bold: boolean;
  italic: boolean;
  underline: boolean;
}

export interface SpacingValues {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface CornerRadiusValues {
  topLeft: number;
  topRight: number;
  bottomLeft: number;
  bottomRight: number;
}

export interface TypographyStyle {
  color: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  fontStyle: FontStyleFlags;
  alignment: TextAlignment;
  margin: SpacingValues;
}

export interface SurveyOption {
  id: string;
  label: string;
}

export type LogicActionType = 'next_question' | 'go_to_question' | 'thank_you' | 'redirect_url';

export interface LogicCondition {
  id: string;
  optionId: string;
  action: LogicActionType;
  targetQuestionIndex?: number;
  redirectUrl?: string;
}

export interface SurveyQuestion {
  id: string;
  title: string;
  subtitle: string;
  options: SurveyOption[];
  allowAdditionalComments: boolean;
  commentPlaceholder: string;
  submitButtonText: string;
  logic: LogicCondition[];
}

export type ThankYouMediaType = 'image' | 'lottie';

export interface ThankYouMedia {
  type: ThankYouMediaType;
  name: string;
  url?: string;
  lottieData?: Record<string, unknown>;
}

export type ThankYouRedirectType = 'url' | 'close' | 'restart';

export interface ThankYouContent {
  enabled: boolean;
  media: ThankYouMedia | null;
  title: string;
  subtitle: string;
  ctaText: string;
  redirectType: ThankYouRedirectType;
  redirectUrl: string;
}

export interface SurveyContent {
  numberOfPages: number;
  questions: SurveyQuestion[];
  thankYou: ThankYouContent;
}

export type OptionLayoutType = 'radio' | 'checkbox' | 'filled' | 'alternative';

export interface AppearanceStyling {
  backgroundColor: string;
  cornerRadius: CornerRadiusValues;
  delaySeconds: number;
  backdropColor: string;
  backdropOpacity: number;
}

export interface OptionListStyling {
  layout: OptionLayoutType;
  height: number;
  bulletSpacing: number;
  optionSpacing: number;
  cornerRadius: CornerRadiusValues;
}

export interface OptionStateStyling {
  borderColor: string;
  textColor: string;
  backgroundColor: string;
  borderWidth: number;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  fontStyle: FontStyleFlags;
  alignment: TextAlignment;
}

export interface AdditionalCommentStyling {
  borderColor: string;
  textColor: string;
  backgroundColor: string;
  borderWidth: number;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  fontStyle: FontStyleFlags;
  alignment: TextAlignment;
}

export interface ButtonStyling {
  fullWidth: boolean;
  borderColor: string;
  textColor: string;
  backgroundColor: string;
  fontFamily: string;
  fontSize: number;
  fontStyle: FontStyleFlags;
  height: number;
  width: number;
  borderWidth: number;
  cornerRadius: CornerRadiusValues;
  alignment: TextAlignment;
  margin: SpacingValues;
}

export type CrossButtonPreset = 'minimal' | 'circle-filled' | 'circle-outlined' | 'rounded-square' | 'soft-pill';

export interface CrossButtonStyling {
  enabled: boolean;
  preset: CrossButtonPreset;
  customIconUrl: string | null;
  customIconName: string | null;
  crossColor: string;
  fillColor: string;
  strokeColor: string;
  size: number;
  margin: SpacingValues;
}

export interface ImageStyling {
  width: number;
  height: number;
  margin: SpacingValues;
}

export interface ThankYouStyling {
  title: TypographyStyle;
  subtitle: TypographyStyle;
  image: ImageStyling;
  button: ButtonStyling;
}

export interface SurveyStyling {
  appearance: AppearanceStyling;
  questionTitle: TypographyStyle;
  subtitle: TypographyStyle;
  optionList: OptionListStyling;
  selectedOption: OptionStateStyling;
  unselectedOption: OptionStateStyling;
  additionalComment: AdditionalCommentStyling;
  ctaButton: ButtonStyling;
  crossButton: CrossButtonStyling;
  thankYou: ThankYouStyling;
}

export interface SurveyCampaign {
  name: string;
  content: SurveyContent;
  styling: SurveyStyling;
}

export type BuilderTab = 'content' | 'styling';
export type ContentSubSection = 'intro' | 'questions' | 'thankyou';
export type PreviewScreen =
  | { type: 'question'; index: number }
  | { type: 'thankyou' };
