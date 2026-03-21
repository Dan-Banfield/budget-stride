import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface OnboardingBooleanProps {
  value: boolean | null;
  onChange: (value: boolean) => void;
  falseLabel?: string;
  trueLabel?: string;
}

export default function OnboardingBoolean({
  value,
  onChange,
  falseLabel = "No",
  trueLabel = "Yes",
}: OnboardingBooleanProps) {
  return (
    <View style={styles.wrapper}>
      <Pressable
        onPress={() => onChange(false)}
        style={[
          styles.button,
          value === false && styles.buttonSelected,
        ]}
      >
        <Text
          style={[
            styles.buttonText,
            value === false && styles.buttonTextSelected,
          ]}
        >
          {falseLabel}
        </Text>
      </Pressable>

      <Pressable
        onPress={() => onChange(true)}
        style={[
          styles.button,
          value === true && styles.buttonSelected,
        ]}
      >
        <Text
          style={[
            styles.buttonText,
            value === true && styles.buttonTextSelected,
          ]}
        >
          {trueLabel}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    maxWidth: 320,
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#A67B5B",
    backgroundColor: "#E4D5B4",
    alignItems: "center",
  },
  buttonSelected: {
    backgroundColor: "#A67B5B",
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#A67B5B",
  },
  buttonTextSelected: {
    color: "#F5F5DC",
  },
});