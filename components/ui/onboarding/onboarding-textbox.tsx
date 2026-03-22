import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

interface OnboardingTextboxProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
}

export default function OnboardingTextbox({
  value,
  onChange,
  placeholder = "Type your answer...",
  maxLength = 50,
}: OnboardingTextboxProps) {
  return (
    <View style={styles.wrapper}>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#A67B5B"
        multiline
        maxLength={maxLength}
        style={styles.input}
        textAlignVertical="top"
      />
      <Text style={styles.counter}>
        {value.length}/{maxLength}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    maxWidth: 340,
  },
  input: {
    width: "100%",
    minHeight: 140,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    backgroundColor: "#E4D5B4",
    color: "#A67B5B",
    borderColor: "#A67B5B",
    fontSize: 16,
  },
  counter: {
    marginTop: 6,
    textAlign: "right",
    fontSize: 12,
    color: "#A67B5B",
    opacity: 0.7,
  },
});
