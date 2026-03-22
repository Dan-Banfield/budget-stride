import React, { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import QuestionRenderer from "@/components/ui/onboarding/question-renderer";
import { useAuth } from "@/hooks/useAuth";
import { generateAndStoreContext } from "@/services/generateContext";
import { onboardingQuestions } from "@/services/onboarding-quiz";
import { OnboardingAnswers } from "@/services/onboarding.types";
import { router } from "expo-router";

export default function Index() {
  const [answers, setAnswers] = useState<OnboardingAnswers>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();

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

    // After password question, create account immediately
    if (currentQuestion.id === "password") {
      try {
        setLoading(true);
        await signUp(answers.userName!, answers.password!);
      } catch (error) {
        console.error("Signup failed:", error);
        return;
      } finally {
        setLoading(false);
      }
    }

    // Last question — generate context
    if (currentIndex === visibleQuestions.length - 1) {
      try {
        setLoading(true);
        await generateAndStoreContext(answers);
        console.log("Onboarding complete!");
        router.replace("/(tabs)/budgets");
      } catch (error) {
        console.error("Context generation failed:", error);
      } finally {
        setLoading(false);
      }
      return;
    }

    setCurrentIndex((prev) => prev + 1);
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
    <View
      style={{
        flex: 1,
      }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <QuestionRenderer
          question={currentQuestion}
          answers={answers}
          onChange={handleChange}
          onContinue={handleContinue}
          canContinue={isAnswered()}
        />
      </SafeAreaView>

      {currentIndex > 0 ? (
        <Pressable
          onPress={handleBack}
          style={{
            position: "absolute",
            top: 60,
            left: 20,
            paddingVertical: 8,
            paddingHorizontal: 12,
          }}
        >
          <Text style={{ color: "#A67B5B", fontSize: 16 }}>Back</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
