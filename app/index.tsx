import React, { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ThemedView } from "@/components/themed-view";
import QuestionRenderer from "../components/ui/onboarding/question-renderer";
import { onboardingQuestions } from "../scripts/services/onboarding-quiz";
import { OnboardingAnswers } from "../scripts/services/onboarding.types";

export default function Index() {
  const insets = useSafeAreaInsets();

  const [answers, setAnswers] = useState<OnboardingAnswers>({});
  const [currentIndex, setCurrentIndex] = useState(0);

  const visibleQuestions = useMemo(() => {
    return onboardingQuestions.filter((question) =>
      question.shouldAsk ? question.shouldAsk(answers) : true,
    );
  }, [answers]);

  const currentQuestion = visibleQuestions[currentIndex];

  const handleChange = (
    id: keyof OnboardingAnswers,
    value: string | number | boolean,
  ) => {
    setAnswers((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const isAnswered = () => {
    if (!currentQuestion) return false;

    const value = answers[currentQuestion.id];

    if (!currentQuestion.required) return true;

    return value !== undefined && value !== null && value !== "";
  };

  const handleContinue = () => {
    if (!currentQuestion) return;

    if (!isAnswered()) return;

    if (currentIndex < visibleQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      console.log("Onboarding complete:", answers);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  if (!currentQuestion) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>No onboarding questions available.</Text>
      </View>
    );
  }

  return (
    <ThemedView
      style={{
        flex: 1,
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
        paddingRight: insets.right,
      }}
    >
      <QuestionRenderer
        question={currentQuestion}
        answers={answers}
        onChange={handleChange}
        onContinue={handleContinue}
        canContinue={isAnswered()}
      />

      {currentIndex > 0 ? (
        <Pressable
          onPress={handleBack}
          style={{
            position: "absolute",
            top: insets.top + 20,
            left: 20,
            paddingVertical: 8,
            paddingHorizontal: 12,
          }}
        >
          <Text style={{ color: "#A67B5B", fontSize: 16 }}>Back</Text>
        </Pressable>
      ) : null}
    </ThemedView>
  );
}
