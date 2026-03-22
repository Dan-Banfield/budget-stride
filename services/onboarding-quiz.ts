import { OnboardingAnswers } from "./onboarding.types";

export type QuestionType =
  | "text" // Single line text answer.
  | "number" // Integer input with stepper widget
  | "value" // Amount of Money, marked with £
  | "single-select" // Dropdown of pre-defined answers in onboarding.types.ts
  | "boolean" // Yes/No toggles
  | "textbox" // Multi-line text answer.
  | "password"; // Bespoke to allow for Secure Password Entry

export interface QuestionOption {
  label: string;
  value: string | number | boolean;
}

export interface OnboardingQuestion {
  id: keyof OnboardingAnswers;
  label: string | ((answers: OnboardingAnswers) => string);
  description?: string | ((answers: OnboardingAnswers) => string);
  type: QuestionType;
  placeholder?: string;
  options?: QuestionOption[];
  required?: boolean;
  shouldAsk?: (answers: OnboardingAnswers) => boolean;
}

export const onboardingQuestions: OnboardingQuestion[] = [
  {
    id: "username",
    label: "Choose a username",
    description: "Max 16 characters, no spaces",
    type: "text",
    required: true,
  },
  {
    id: "password",
    label: "Choose a password",
    description: "Must be at least 6 characters",
    type: "text",
    required: true,
  },
  {
    id: "userName",
    label: "Hi! What's your name?",
    type: "text",
    required: true,
  },

  {
    id: "password",
    label: (a) => `Hey, ${a.userName ?? "there"}! Let's set a password for your account!`,
    description: "We do love security...",
    type: "password",
    required: true,
  },

  {
    id: "agentName",
    label: `It seems I've forgotten my name... do you know it?`,
    type: "text",
    required: true,
  },
  {
    id: "age",
    label: "How old are you?",
    type: "number",
    placeholder: "18",
    required: true,
  },
  {
    id: "employmentStatus",
    label: "Which best describes you?",
    type: "single-select",
    required: true,
    options: [
      { label: "Employed", value: "employed" },
      { label: "Student", value: "unemployedStudent" },
      { label: "Unemployed", value: "unemployed" },
      { label: "Working Student", value: "employedStudent" },
      { label: "Other", value: "other" },
    ],
  },
  {
    id: "otherSelected",
    label: "Oh? Tell me more so I can understand!",
    description: "You can skip this step if desired \n (but it would help!).",
    type: "textbox",
    required: false,
    shouldAsk: (a) => a.employmentStatus === "other",
  },
  {
    id: "incomeSource",
    label: "What is the Payee name of your employer in your bank statement?",
    description: (a) =>
      `This will help ${a.agentName ?? "the Agent"} interpret your statements`,
    type: "text",
    shouldAsk: (a) =>
      a.employmentStatus === "employed" ||
      a.employmentStatus === "employedStudent",
  },
  {
    id: "supportIncome",
    label: "Do you receive any consistent extra income?",
    description: "Student finance, family, benefits etc",
    type: "boolean",
    shouldAsk: (a) =>
      a.employmentStatus === "employed" ||
      a.employmentStatus === "employedStudent",
  },
  {
    id: "supportIncomeVolume",
    label: "Tell me a bit about that, how much do you receive? Could you tell me their name(s)?",
    type: "textbox",
    shouldAsk: (a) => a.supportIncome == true,
  },
  {
    id: "housingInfo",
    label: "Tell me about your housing conditions!",
    type: "single-select",
    options: [
      { label: "Student Accomodation", value: "studentAccomodation" },
      { label: "Renting (Alone)", value: "rentingAlone" },
      { label: "Renting (Shared)", value: "rentingShared" },
      { label: "Living with Parents", value: "withParents" },
      { label: "Living with Partner", value: "withPartner" },
    ],
    required: true,
  },
  {
    id: "debtRepayments",
    label: "Do you have any monthly repayments?",
    type: "boolean",
    required: true,
  },
  {
    id: "smokingStatus",
    label: "Do you spend money on smoking or vaping?",
    type: "boolean",
    shouldAsk: (a) => (a.age ?? 0) >= 18,
  },
  {
    id: "wantsToReduceSmoking",
    label: "Would you like help cutting back?",
    type: "single-select",
    options: [
      { label: "Yes", value: "yes" },
      { label: "Maybe", value: "maybe" },
      { label: "No", value: "no" },
    ],
    shouldAsk: (a) => a.smokingStatus === true,
  },
  {
    id: "drinkingStatus",
    label: "Be honest, do you spend a lot of money on alcohol?",
    description: "It's ok, I wont judge...",
    type: "boolean",
    shouldAsk: (a) => (a.age ?? 0) >= 18,
  },
  {
    id: "wantsToReduceDrinking",
    label: "Would you like to drink less?",
    type: "single-select",
    options: [
      { label: "Yes", value: "yes" },
      { label: "Maybe", value: "maybe" },
      { label: "No", value: "no" },
    ],
    placeholder: "No",
    shouldAsk: (a) => a.drinkingStatus === true,
  },
  {
    id: "nightsOutStatus",
    label: "Do nights out take a noticeable chunk of your money?",
    type: "boolean",
    shouldAsk: (a) => (a.age ?? 0) >= 18,
  },
  {
    id: "wantsToReduceNightsOut",
    label: "Want help cutting back on that?",
    description: "It's okay to like a night out...",
    type: "single-select",
    options: [
      { label: "Yes", value: "yes" },
      { label: "Maybe", value: "maybe" },
      { label: "No", value: "no" },
    ],
    placeholder: "No",
    shouldAsk: (a) => a.nightsOutStatus === true,
  },
  {
    id: "overspendAreas",
    label: "What do you feel you overspend on?",
    description: "If you're unsure, you can skip this question, however this.",
    type: "textbox",
  },
  {
    id: "safetyNet",
    label: "Do you have a financial safety net?",
    description: "This could be savings, family members etc.",
    type: "single-select",
    options: [
      { label: "No Savings", value: "none" },
      { label: "Some", value: "some" },
      { label: "Comfortable", value: "comfortable" },
    ],
  },
  {
    id: "primaryGoal",
    label: "What matters most right now?",
    type: "single-select",
    required: true,
    options: [
      { label: "Save money", value: "saveMoney" },
      { label: "Stop overspending", value: "controlSpending" },
      { label: "Pay off debt", value: "debtPayment" },
      { label: "Understand my spending", value: "mindfulness" },
    ],
  },
  {
    id: "willingnessToChange",
    label: "Be honest — are you willing to cut back?",
    type: "single-select",
    options: [
      { label: "Yes, seriously", value: "high" },
      { label: "A bit", value: "medium" },
      { label: "Not really", value: "low" },
    ],
  },
  {
    id: "accountabilityStyle",
    label: "How should I keep you on track?",
    type: "single-select",
    required: true,
    options: [
      { label: "Gently", value: "gentle" },
      { label: "Honestly", value: "honest" },
      { label: "Brutally honestly", value: "brutal" },
      { label: "Rudely", value: "rude" },
    ],
  },
];