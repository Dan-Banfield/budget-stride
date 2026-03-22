import React from "react";
import { Text, View } from "react-native";

import { OnboardingQuestion } from "../../../services/onboarding-quiz";
import { OnboardingAnswers } from "../../../services/onboarding.types";

import OnboardingAge from "./onboarding-age";
import OnboardingBoolean from "./onboarding-boolean";
import OnboardingLayout from "./onboarding-layout";
import OnboardingText from "./onboarding-oneline";
import OnboardingSelect from "./onboarding-select";
import OnboardingTextbox from "./onboarding-textbox";
import OnboardingMoney from "./onboarding-value";

interface QuestionRendererProps {
  question: OnboardingQuestion;
  answers: OnboardingAnswers;
  onChange: (
    id: keyof OnboardingAnswers,
    value: string | number | boolean,
  ) => void;
  onContinue: () => void;
  canContinue: boolean;
}

export default function QuestionRenderer({
  question,
  answers,
  onChange,
  onContinue,
  canContinue,
}: QuestionRendererProps) {
  const resolvedLabel =
    typeof question.label === "function"
      ? question.label(answers)
      : question.label;

  const resolvedDescription =
    typeof question.description === "function"
      ? question.description(answers)
      : question.description;

  const value = answers[question.id];

  const renderInput = () => {
    switch (question.type) {
      case "text":
      case "password":
        return (
          <OnboardingText
            value={typeof value === "string" ? value : ""}
            onChange={(newValue) => onChange(question.id, newValue)}
            placeholder={question.placeholder}
            type={question.type}
          />
        );

      case "textbox":
        return (
          <OnboardingTextbox
            value={typeof value === "string" ? value : ""}
            onChange={(newValue) => onChange(question.id, newValue)}
            placeholder={question.placeholder}
          />
        );

      case "number":
        return (
          <OnboardingAge
            value={typeof value === "number" ? value : 18}
            min={8}
            onChange={(newValue) => onChange(question.id, newValue)}
          />
        );

      case "value":
        return (
          <OnboardingMoney
            value={typeof value === "string" ? value : ""}
            onChange={(newValue) => onChange(question.id, newValue)}
            placeholder={question.placeholder}
          />
        );

      case "boolean":
        return (
          <OnboardingBoolean
            value={typeof value === "boolean" ? value : null}
            onChange={(newValue) => onChange(question.id, newValue)}
          />
        );

      case "single-select":
        return (
          <OnboardingSelect
            value={value}
            options={question.options ?? []}
            onChange={(newValue) => onChange(question.id, newValue)}
          />
        );

      default:
        return (
          <View>
            <Text>Unsupported question type.</Text>
          </View>
        );
    }
  };

  return (
    <OnboardingLayout
      title={resolvedLabel}
      description={resolvedDescription}
      onContinue={onContinue}
      continueDisabled={!canContinue}
    >
      {renderInput()}
    </OnboardingLayout>
  );
}
