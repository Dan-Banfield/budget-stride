import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

interface OnboardingAgeProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export default function OnboardingAge({
  value,
  onChange,
  min = 0,
  max = 120,
}: OnboardingAgeProps) {
  const handleIncrement = () => {
    if (value < max) onChange(value + 1);
  };

  const handleDecrement = () => {
    if (value > min) onChange(value - 1);
  };

  const handleInputChange = (text: string) => {
    if (text === "") {
      onChange(min);
      return;
    }

    const parsed = parseInt(text, 10);
    if (!isNaN(parsed) && parsed >= min && parsed <= max) {
      onChange(parsed);
    }
  };

  return (
    <View style={styles.wrapper}>
      <Pressable onPress={handleDecrement} style={styles.stepButton}>
        <Text style={styles.stepButtonText}>−</Text>
      </Pressable>

      <TextInput
        value={String(value)}
        onChangeText={handleInputChange}
        keyboardType="numeric"
        style={styles.input}
      />

      <Pressable onPress={handleIncrement} style={styles.stepButton}>
        <Text style={styles.stepButtonText}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    maxWidth: 320,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E4D5B4",
  },
  stepButtonText: {
    fontSize: 28,
    fontWeight: "700",
    color: "#A67B5B",
  },
  input: {
    flex: 1,
    height: 48,
    borderWidth: 2,
    borderRadius: 12,
    textAlign: "center",
    fontSize: 24,
    fontWeight: "600",
    backgroundColor: "#E4D5B4",
    color: "#A67B5B",
    borderColor: "#A67B5B",
  },
});