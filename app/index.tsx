import React, { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ThemedView } from "@/components/themed-view";
import QuestionRenderer from "@/components/ui/onboarding/question-renderer";
import { onboardingQuestions } from "@/services/onboarding-quiz";
import { OnboardingAnswers } from "@/services/onboarding.types";
import { generateAndStoreContext } from "@/services/generateContext";

export default function Index() {
  const insets = useSafeAreaInsets();

  const [answers, setAnswers] = useState<OnboardingAnswers>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);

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

  const handleContinue = async () => {
    if (!currentQuestion) return;
    if (!isAnswered()) return;

    if (currentIndex < visibleQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Last question — generate context and store in db
      try {
        setLoading(true);
        await generateAndStoreContext(answers);
        console.log("Onboarding complete and context stored!");
        // TODO: navigate to main app here
      } catch (error) {
        console.error("Failed to generate context:", error);
      } finally {
        setLoading(false);
      }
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

      {currentIndex > 0 && !loading ? (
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
