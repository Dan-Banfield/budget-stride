// For defining multi-select questions.

export type EmploymentStatus =
  | "employed"
  | "unemployedStudent"
  | "unemployed"
  | "employedStudent"
  | "other";

export type SupportIncomeFrequency =
  | "daily"
  | "weekly"
  | "monthly"
  | "random";

export type HousingInfo =
  | "studentAccomodation"
  | "rentingAlone"
  | "rentingShared"
  | "withParents"
  | "withPartner";

export type CutbackPreference = "yes" | "no";

export type SafetyNetLevel = "none" | "some" | "comfortable";

export type PrimaryGoal =
  | "saveMoney"
  | "controlSpending"
  | "debtPayment"

export type WillingnessToChange = "high" | "medium" | "low";

export type AccountabilityStyle =
  | "gentle"
  | "honest"
  | "brutal"
  | "rude";

export interface OnboardingAnswers {
  userName?: string;
  agentName?: string;
  age?: number;

  employmentStatus?: EmploymentStatus;

  incomeAmount?: number;

  supportIncome?: boolean;
  supportIncomeFrequency?: SupportIncomeFrequency;

  housingInfo?: HousingInfo;

  essentialSubscriptions?: number;

  smokingStatus?: boolean;
  wantsToReduceSmoking?: CutbackPreference;

  drinkingStatus?: boolean;
  wantsToReduceDrinking?: CutbackPreference;

  nightsOutStatus?: boolean;
  wantsToReduceNightsOut?: CutbackPreference;

  safetyNet?: SafetyNetLevel;

  primaryGoal?: PrimaryGoal;
  willingnessToChange?: WillingnessToChange;
  accountabilityStyle?: AccountabilityStyle;
}