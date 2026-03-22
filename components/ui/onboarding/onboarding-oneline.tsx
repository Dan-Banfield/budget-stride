import React from "react";
import { StyleSheet, TextInput, View } from "react-native";

interface OnboardingTextProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string; 
}

export default function OnboardingText({
  value,
  onChange,
  placeholder = "Type your answer...",
  type, 
}: OnboardingTextProps) {
  
  const isPassword = type === "password";

  return (
    <View style={styles.wrapper}>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#A67B5B"
        style={styles.input}
        
        secureTextEntry={isPassword} 
        autoCapitalize={isPassword ? "none" : "sentences"}
        autoCorrect={!isPassword}
        
        returnKeyType="done"
      />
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
    height: 56,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 2,
    backgroundColor: "#E4D5B4",
    color: "#A67B5B",
    borderColor: "#A67B5B",
    fontSize: 18,
  },
});