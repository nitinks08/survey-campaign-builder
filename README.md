# Survey Campaign Builder

A React + TypeScript app for building and customizing survey campaigns with a live mobile preview. Changes made in the **Content** or **Styling** tab update the mobile preview right away without needing a save button or page refresh.

Built as part of the AppVersal frontend assignment.

## Live Demo

- **Live URL:** _Add your deployed Vercel / Netlify link here_
- **Repo:** https://github.com/nitinks08/survey-campaign-builder

## Tech Stack

- **React 18** & **TypeScript**
- **Vite** (dev server & build)
- **Tailwind CSS**
- **lucide-react** (icons)
- **lottie-react** (renders uploaded `.json` Lottie animations)
- Context API + `useReducer` for state, undo/redo, and `localStorage` persistence

## What's Included

### Content Tab
- **Introduction:** Set the number of survey pages (each page maps to a question). Updating the count adds or removes question sections automatically.
- **Questions:** Edit title, subtitle, and options (min 2, unlimited add, delete option). Includes a toggle for additional comments, simple conditional logic rules (`next question`, `jump to question`, `thank you page`, or `redirect URL`), and custom submit button text.
- **Thank You Page:** Optional toggle. Supports uploading **PNG, JPG, JPEG, GIF, and Lottie (`.json`)** files (plus a quick sample Lottie animation), title, subtitle, CTA button text, and redirect action (`URL`, `Close`, or `Restart`).

### Styling Tab
- **Appearance:** Background color, 4-corner radius (with link toggle), display delay in seconds, backdrop color and opacity.
- **Question Title & Subtitle:** Color, font family, size, weight, bold/italic/underline, alignment, and margins.
- **Option List:** Layouts (`Radio`, `Checkbox`, `Filled`, `Alternative` 2-col grid), height, bullet spacing, option spacing, and corner radius.
- **Selected Option, Unselected Option & Additional Comments:** Border/text/background colors, border width, font controls, style, and alignment.
- **CTA Button & Thank You Button:** Full-width toggle, colors, font, size, style, height, width, border width, 4-corner radius, alignment, and margins.
- **Cross Button:** Enable/disable toggle, 5 preset styles, custom icon upload, cross/fill/stroke colors, size, and margins.
- **Thank You Page Styling:** Title, subtitle, image width/height/margins, and button styles.

### Live Mobile Preview
- Sticky mobile frame on the right (switches to Edit/Preview tabs on smaller screens).
- Interactive options (single select for radio/filled/grid, multi-select for checkbox), comment box, working conditional logic navigation, dismiss/reopen cross button, and a Replay button to test display delay.
- Auto-sync follows whichever section you edit, or you can lock/pin the preview to any screen using the pills below the phone.

Also includes basic undo/redo, reset to defaults, and JSON export from the header.

## Folder Structure

```text
src/
├── components/
│   ├── content/
│   │   ├── ContentPanel.tsx
│   │   ├── IntroSection.tsx
│   │   ├── QuestionSection.tsx
│   │   └── ThankYouSection.tsx
│   ├── layout/
│   │   └── TopHeader.tsx
│   ├── preview/
│   │   ├── CrossButton.tsx
│   │   └── LiveMobilePreview.tsx
│   ├── styling/
│   │   └── StylingPanel.tsx
│   └── ui/                     # reusable inputs & controls
│       ├── AccordionSection.tsx
│       ├── ButtonStyleControls.tsx
│       ├── ColorPicker.tsx
│       ├── CornerRadiusInput.tsx
│       ├── OptionStateControls.tsx
│       ├── SpacingInput.tsx
│       ├── TextFormatControls.tsx
│       ├── ToggleSwitch.tsx
│       └── TypographyControls.tsx
├── context/
│   └── SurveyContext.tsx       # reducer state, history & localStorage
├── data/
│   └── defaultSurvey.ts        # initial campaign config & font list
├── types/
│   └── survey.ts
├── utils/
│   └── styleHelpers.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Getting Started

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Deployment

Includes `vercel.json` for SPA routing. On Vercel or Netlify:
- **Build command:** `npm run build`
- **Output directory:** `dist`
