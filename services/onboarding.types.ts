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

export type CutbackPreference = "yes" | "maybe" | "no";

export type SafetyNetLevel = "none" | "some" | "comfortable";

export type PrimaryGoal =
  | "saveMoney"
  | "controlSpending"
  | "debtPayment"
  | "mindfulness";

export type WillingnessToChange = "high" | "medium" | "low";

export type AccountabilityStyle =
  | "gentle"
  | "honest"
  | "brutal"
  | "rude";

export interface OnboardingAnswers {
  username?: string;
  password?: string;

  userName?: string;
  agentName?: string;
  age?: number;

  employmentStatus?: EmploymentStatus;
  otherSelected?: string;

  incomeSource?: string;

  supportIncome?: boolean;
  supportIncomeVolume?: string;

  housingInfo?: HousingInfo;

  debtRepayments?: boolean;
  essentialSubscriptionsWhitelist?: string;

  smokingStatus?: boolean;
  wantsToReduceSmoking?: CutbackPreference;

  drinkingStatus?: boolean;
  wantsToReduceDrinking?: CutbackPreference;

  nightsOutStatus?: boolean;
  wantsToReduceNightsOut?: CutbackPreference;

  overspendAreas?: string;

  safetyNet?: SafetyNetLevel;

  primaryGoal?: PrimaryGoal;
  willingnessToChange?: WillingnessToChange;
  accountabilityStyle?: AccountabilityStyle;
}