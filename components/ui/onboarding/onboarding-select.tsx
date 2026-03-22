import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface SelectOption {
  label: string;
  value: string | number | boolean;
}

interface OnboardingSelectProps {
  value?: string | number | boolean;
  options: SelectOption[];
  onChange: (value: string | number | boolean) => void;
}

export default function OnboardingSelect({
  value,
  options,
  onChange,
}: OnboardingSelectProps) {
  return (
    <View style={styles.wrapper}>
      {options.map((option) => {
        const isSelected = value === option.value;

        return (
          <Pressable
            key={String(option.value)}
            onPress={() => onChange(option.value)}
            style={[
              styles.optionButton,
              isSelected && styles.optionButtonSelected,
            ]}
          >
            <Text
              style={[
                styles.optionText,
                isSelected && styles.optionTextSelected,
              ]}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    maxWidth: 340,
    gap: 12,
  },
  optionButton: {
    width: "100%",
    minHeight: 56,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#A67B5B",
    backgroundColor: "#E4D5B4",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  optionButtonSelected: {
    backgroundColor: "#A67B5B",
  },
  optionText: {
    color: "#A67B5B",
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
  },
  optionTextSelected: {
    color: "#F5F5DC",
  },
});