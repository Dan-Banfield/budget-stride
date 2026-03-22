import {
    Image,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableWithoutFeedback,
    View,
} from "react-native";
import horseImage from "../../../assets/images/horse-standard.png";

interface OnboardingLayoutProps {
  title: string;
  description?: string;
  buttonLabel?: string;
  onContinue?: () => void;
  continueDisabled?: boolean;
  children: React.ReactNode;
}

/**
 * Handle the background layer and buttons that are consistent across all Onboarding views.
 */
export default function OnboardingLayout({
  title,
  description,
  buttonLabel = "Continue",
  onContinue,
  continueDisabled = false,
  children,
}: OnboardingLayoutProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={80}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={{ flex: 1 }}>
            
            {/* Top Bar */}
            <View style={styles.topBar}>
              <Text style={styles.topBarText}>Onboarding</Text>
            </View>

            {/* Content */}
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              keyboardShouldPersistTaps="handled"
            >
              <View style={styles.content}>
                <Text style={styles.title}>{title}</Text>

                {description ? (
                  <Text style={styles.description}>{description}</Text>
                ) : null}

                <View style={styles.inputArea}>{children}</View>

                <View style={styles.imageWrapper}>
                  <Image source={horseImage} style={styles.image} resizeMode="cover" />
                </View>

                <Pressable
                  onPress={onContinue}
                  disabled={continueDisabled}
                  style={[
                    styles.continueButton,
                    continueDisabled && styles.continueButtonDisabled,
                  ]}
                >
                  <Text style={styles.continueButtonText}>{buttonLabel}</Text>
                </Pressable>
              </View>
            </ScrollView>

          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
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
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "500",
    textAlign: "center",
    color: "#A67B5B",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    color: "#A67B5B",
    opacity: 0.9,
    maxWidth: 340,
    lineHeight: 22,
  },
  inputArea: {
    width: "100%",
    alignItems: "center",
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
    maxWidth: 340,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: "#A67B5B",
    alignItems: "center",
  },
  continueButtonDisabled: {
    opacity: 0.5,
  },
  continueButtonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#F5F5DC",
  },
});