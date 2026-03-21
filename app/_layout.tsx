import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import * as Notifications from "expo-notifications";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import "react-native-reanimated";

import { generatePushNotificationTextAsync } from "../api/ai";

import {
  requestNotificationPermissionsAsync,
  sendLocalNotificationAsync,
} from "../services/NotificationService";

import { useColorScheme } from "@/hooks/use-color-scheme";

// Creates a notification handler to tell the app to still display notifications even if the app is active
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    const triggerWelcomeRoast = async () => {
      try {
        // Step 1: Ask for permission
        await requestNotificationPermissionsAsync();

        // Step 2: Feed it a test transaction
        const testTransaction = "£42.50 at The Slug and Lettuce";

        // Step 3: Generate the sassy text via Groq
        const notificationBody =
          await generatePushNotificationTextAsync(testTransaction);

        // Step 4: Fire the local push notification!
        if (notificationBody) {
          await sendLocalNotificationAsync(
            "💸 Spending Alert",
            notificationBody,
          );
        }
      } catch (error) {
        console.error("Failed to execute the welcome roast sequence:", error);
      }
    };

    triggerWelcomeRoast();
  }, []);
  // --- NEW NOTIFICATION LOGIC ENDS HERE ---

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Modal" }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
