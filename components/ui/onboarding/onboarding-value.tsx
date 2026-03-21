import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

interface OnboardingMoneyProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function OnboardingMoney({
  value,
  onChange,
  placeholder = "0.00",
}: OnboardingMoneyProps) {
  const handleChange = (text: string) => {
    const cleaned = text.replace(/[^\d.]/g, "");
    onChange(cleaned);
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.currency}>£</Text>
      <TextInput
        value={value}
        onChangeText={handleChange}
        placeholder={placeholder}
        keyboardType="decimal-pad"
        placeholderTextColor="#A67B5B"
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    maxWidth: 320,
    position: "relative",
    justifyContent: "center",
  },
  currency: {
    position: "absolute",
    left: 16,
    zIndex: 1,
    fontSize: 28,
    color: "#A67B5B",
  },
  input: {
    width: "100%",
    height: 64,
    borderWidth: 2,
    borderRadius: 12,
    paddingLeft: 40,
    paddingRight: 16,
    textAlign: "center",
    fontSize: 24,
    fontWeight: "600",
    backgroundColor: "#E4D5B4",
    color: "#A67B5B",
    borderColor: "#A67B5B",
  },
});