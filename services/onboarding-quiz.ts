import { OnboardingAnswers } from "./onboarding.types";

export type QuestionType =
  | "text"
  | "number"
  | "value"
  | "single-select"
  | "boolean"
  | "textbox"
  | "password";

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
    id: "userName",
    label: "Hey there! What's your name?",
    description:
      "This will be your username, and is how Horsey will addresses you!\n(Maximum 16 characters, and no spaces!)",
    type: "textbox",
    required: true,
  },
  {
    id: "password",
    label: `Nice to meet you! Now, choose a password...`,
    description: "Make sure it's secure!",
    type: "password",
    required: true,
  },
  {
    id: "agentName",
    label: (a) =>
      `Hey, ${a.userName ?? ""}, I forgot my name... what're you gonna call me?`,
    type: "textbox",
    required: true,
  },
  {
    id: "age",
    label: "How old are you?",
    description: "This will be used to personalise your preferences.",
    type: "number",
    placeholder: "18",
    required: true,
  },
  {
    id: "employmentStatus",
    label: "What best describes you?",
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
    label: "Tell me more so I can help!",
    description: "You can skip this step if desired\n(but it would help!).",
    type: "textbox",
    required: false,
    shouldAsk: (a) => a.employmentStatus === "other",
  },
  {
    id: "incomeSource",
    label:
      "What is the name of your employer as it appears in your bank statements?",
    description: (a) =>
      `This will help ${a.agentName ?? "the Agent"} interpret your statements`,
    type: "textbox",
    shouldAsk: (a) =>
      a.employmentStatus === "employed" ||
      a.employmentStatus === "employedStudent",
    required: true,
  },
  {
    id: "supportIncome",
    label: "Do you receive any consistent additional income?",
    description: "Student finance, family, benefits etc",
    type: "boolean",
    shouldAsk: (a) =>
      a.employmentStatus === "employed" ||
      a.employmentStatus === "employedStudent",
  },
  {
    id: "supportIncomeVolume",
    label: "Tell me a bit about that, could you tell me their name?",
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
    description: "(money that you owe on a consistent basis).",
    type: "boolean",
    required: true,
  },
  {
    id: "smokingStatus",
    label: "Do you spend money on smoking or vaping?",
    type: "boolean",
    shouldAsk: (a) => (a.age ?? 0) >= 18,
    required: true,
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
    description: "It's okay, I don't judge!",
    type: "boolean",
    shouldAsk: (a) => (a.age ?? 0) >= 18,
  },
  {
    id: "wantsToReduceDrinking",
    label: "Would you like to cut back on drinking?",
    type: "single-select",
    options: [
      { label: "Yes", value: "yes" },
      { label: "Maybe", value: "maybe" },
      { label: "No", value: "no" },
    ],
    placeholder: "No!",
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
    label: "Want help cutting back on your time out?",
    description: "The occassional night out isn't a bad thing!",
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
    label: "What do you feel you overspend on? If anything...",
    description: "If you're unsure, you can skip this question.",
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
    required: true,
  },
  {
    id: "primaryGoal",
    label: "What matters most to you right now?",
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
    label: "How willing are you to make sacrifices to achieve your goal?",
    type: "single-select",
    options: [
      { label: "Yes, seriously", value: "high" },
      { label: "A bit", value: "medium" },
      { label: "Not really", value: "low" },
    ],
  },
  {
    id: "accountabilityStyle",
    label: "To what degree should I keep you on track?",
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
