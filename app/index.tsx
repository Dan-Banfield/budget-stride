import QuestionRenderer from "@/components/ui/onboarding/question-renderer";
import { useAuth } from "@/hooks/useAuth";
import { generateAndStoreContext } from "@/services/generateContext";
import { onboardingQuestions } from "@/services/onboarding-quiz";
import { OnboardingAnswers } from "@/services/onboarding.types";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Index() {
  const [answers, setAnswers] = useState<OnboardingAnswers>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();

  const insets = useSafeAreaInsets();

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
    if (!isAnswered()) return;

    if (currentQuestion.id === "userName") {
      const userName = answers.userName!;
      if (userName.length > 16) {
        Alert.alert(
          "Invalid Username",
          "Username must be 16 characters or less",
        );
        return;
      }
      if (/\s/.test(userName)) {
        Alert.alert("Invalid Username", "Username cannot contain spaces");
        return;
      }
    }

    if (currentQuestion.id === "password") {
      const password = answers.password!;
      if (password.length < 6) {
        Alert.alert(
          "Invalid Password",
          "Password must be at least 6 characters",
        );
        return;
      }
      try {
        setLoading(true);
        await signUp(answers.userName!, answers.password!);
      } catch (error: any) {
        if (
          error.message?.includes("already registered") ||
          error.message?.includes("already exists")
        ) {
          Alert.alert(
            "Username Taken",
            "That username is already taken, please choose another",
          );
        } else {
          Alert.alert(
            "Signup Failed",
            error.message ?? "Something went wrong, please try again",
          );
        }
        return;
      } finally {
        setLoading(false);
      }
    }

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
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#E4D5B4",
        }}
      >
        <Text>No onboarding questions available.</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#E4D5B4" }}>
      {loading ? (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text>Setting up your profile...</Text>
        </View>
      ) : (
        <View
          style={{
            flex: 1,
            paddingTop: insets.top,
            paddingBottom: insets.bottom,
          }}
        >
          <QuestionRenderer
            question={currentQuestion}
            answers={answers}
            onChange={handleChange}
            onContinue={handleContinue}
            canContinue={isAnswered()}
          />
        </View>
      )}

      {currentIndex > 0 && !loading ? (
        <Pressable
          onPress={handleBack}
          style={{
            position: "absolute",
            top: insets.top + 10,
            left: 20,
            paddingVertical: 8,
            paddingHorizontal: 12,
            zIndex: 10,
          }}
        >
          <Text style={{ color: "#A67B5B", fontSize: 16 }}>Back</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
