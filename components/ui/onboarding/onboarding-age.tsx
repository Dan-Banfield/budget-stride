import { useState } from "react";
import {
    Image,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import horseImage from "../../../assets/images/horse-standard.png";

export default function OnboardingAge() {
  const [age, setAge] = useState<number>(25);

  const handleIncrement = () => {
    if (age < 120) setAge(age + 1);
  };

  const handleDecrement = () => {
    if (age > 0) setAge(age - 1);
  };

  const handleInputChange = (text: string) => {
    const value = parseInt(text, 10);
    if (!isNaN(value) && value >= 0 && value <= 120) {
      setAge(value);
    } else if (text === "") {
      setAge(0);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.topBarText}>Onboarding</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.question}>How old are you?</Text>

        <View style={styles.inputWrapper}>
          <Pressable onPress={handleDecrement} style={styles.stepButton}>
            <Text style={styles.stepButtonText}>−</Text>
          </Pressable>

          <TextInput
            value={String(age)}
            onChangeText={handleInputChange}
            keyboardType="numeric"
            style={styles.input}
          />

          <Pressable onPress={handleIncrement} style={styles.stepButton}>
            <Text style={styles.stepButtonText}>+</Text>
          </Pressable>
        </View>

        <View style={styles.imageWrapper}>
          <Image source={horseImage} style={styles.image} resizeMode="cover" />
        </View>

        <Pressable style={styles.continueButton}>
          <Text style={styles.continueButtonText}>Continue</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5DC",
  },
  topBar: {
    padding: 16,
    backgroundColor: "#E4D5B4",
  },
  topBarText: {
    fontSize: 20,
    fontWeight: "600",
    textAlign: "center",
    color: "#A67B5B",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 32,
  },
  question: {
    fontSize: 28,
    fontWeight: "500",
    textAlign: "center",
    color: "#A67B5B",
  },
  inputWrapper: {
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
  imageWrapper: {
    width: 192,
    height: 192,
    borderRadius: 12,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  continueButton: {
    width: "100%",
    maxWidth: 320,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#A67B5B",
  },
  continueButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#F5F5DC",
  },
});