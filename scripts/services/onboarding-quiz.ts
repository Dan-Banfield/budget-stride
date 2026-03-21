import { OnboardingAnswers } from "./onboarding.types";

/**
 * Flags question type for UI implementation.
 */
export type QuestionType =
  | "text" // Single line text answer.
  | "number" // Integer input with stepper widget
  | "value" // Amount of Money, marked with £
  | "single-select" // Dropdown of pre-defined answers in onboarding.types.ts
  | "boolean" // Yes/No toggles
  | "textbox"; // Multi-line text answer.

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

  /**
   * Determines whether the question should be shown
   * based on previous answers.
   */
  shouldAsk?: (answers: OnboardingAnswers) => boolean;
}

/**
 * All the question's that could be asked during onboarding.
 * Some responses only occur when certain respones are selected.
 * NOTE: Description is meant to be shown on the UI as a footer to the question.
 */
export const onboardingQuestions: OnboardingQuestion[] = [
	// Getting User name
  {
    // Imperative the Agent remembers this to use during processes, such as the Weekly Wrapped, for personalisation.
    id: "userName",
    label: "Hi! What's your name?",
    type: "text",
    required: true,
  },
  {
    // To be utilised in Notification pushes
    id: "agentName",
    label: (a) => `Hey, ${a.userName ?? "there"}! I forgot my name... do you know it?`,
    type: "text",
    required: true,
  },

  {
    // Determines whether Users are prompted with substance based questions.
    id: "age",
    label: "How old are you?",
    type: "number",
    required: true,
  },
  {
    id: "employmentStatus",
    label: "Which best describes you?",
    type: "single-select",
    required: true,
    options: [
      { label: "Employed", value: "employed" }, // Agent may be more lenient due to less stress from higher spending.
      { label: "Student", value: "unemployedStudent" }, // Agent may infer lower income, due to student status.
      { label: "Unemployed", value: "unemployed"}, // Agent may infer lower 
      { label: "Working Student", value: "employedStudent"}, // Agent may be slightly more lenient with spending.
      { label: "Other", value: "other" }, 
    ],
  },

  {
    id: "otherSelected",
    label: "Oh? Tell me more so I can understand!",
    description: "You can skip this step if desired \n (but it would help!).",
    type: "textbox",
    required: false,
    shouldAsk: (a) => a.employmentStatus === "other"
  },

  {
    id: "incomeSource",
    label: "What is the Payee name of your employer in your bank statement?",
    description: (a) => `This will help ${a.agentName ?? "the Agent"} interpret your statements`,
    type: "text",
    shouldAsk: (a) => a.employmentStatus === "employed" || a.employmentStatus === "employedStudent",
  },

  {
    id: "supportIncome",
    label: "Do you receive any consistent extra income?",
    description: "Student finance, family, benefits etc",
    type: "boolean",
    shouldAsk: (a) => a.employmentStatus === "employed" || a.employmentStatus === "employedStudent",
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
      {label: "Student Accomodation", value: "studentAccomodation"}, // Agent may infer lower income, due to student status.
      {label: "Renting (Alone)", value: "rentingAlone"},
      {label: "Renting (Shared)", value: "rentingShared"},
      {label: "Living with Parents", value: "withParents"}, // Agent may infer lower standard living costs.
      {label: "Living with Partner", value: "withPartner"} // Agent may infer higher standard living costs.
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
    // Gives the user the option to whitelist certain transactions from influencing the Agent's decisions.
    id: "essentialSubscriptionsWhitelist",
    label: "Any Subscriptions you rely on, or general Payee's to whitelist?",
    description: (a) => `Anything you enter here will be whitelisted from ${a.agentName ?? "the Agent"}'s analysis...`,
    type: "textbox",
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
      { label: "Yes", value: "yes" }, // Agent is free to critique this habit.
      { label: "Maybe", value: "maybe" }, // Agent may gently and infrequently state savings in relation to reductions in smoking.
      { label: "No", value: "no" }, // Agent is blacklisted from singling out Smoking habits.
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
      { label: "Yes", value: "yes" }, // Agent is free to critique this habit.
      { label: "Maybe", value: "maybe" }, // Agent may gently and infrequently state savings in relation to reductions in drinking.
      { label: "No", value: "no" }, // Agent is blacklisted from singling out drinking habits.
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
    // Freeform extra information for the Agent to utilise, highlighting particular transaction threads to critique primarily, as the User self identified them as areas they spend too much in.
    id: "overspendAreas",
    label: "What do you feel you overspend on?",
    description: "If you're unsure, you can skip this question, however this.",
    placeholder: "User neglected to answer; likely feels they do not overspend on any particular area.",
    type: "textbox", 
  },

  {
    id: "safetyNet",
    label: "Do you have a financial safety net?",
    description: "This could be savings, family members etc.",
    type: "single-select",
    options: [
      { label: "No Savings", value: "none" }, // Agent may impose greater severity on adherence to sensible financial choices, due to a lack of a safety net.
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
      { label: "Yes, seriously", value: "high" }, // Agent may infer they could be less imposing.
      { label: "A bit", value: "medium" }, 
      { label: "Not really", value: "low" }, // Agent may need to be more convincing over certain critiques.
    ],
  },

  {
    /* Semi-user controlled aspect of the Agent's persona. 
    This is the primary signal for how the Agent should act, however the User response in willingnessToChange does also. */
    id: "accountabilityStyle",
    label: "How should I keep you on track?",
    type: "single-select",
    required: true,
    options: [
      { label: "Gently", value: "gentle" }, 
      { label: "Honestly", value: "honest" },
      { label: "Brutally honestly", value: "brutal" },
      { label: "Rudely", value: "rude"}
    ],
  },
];