import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { fetchUserContext } from "./fetchUserContext";

/**
 * Requests the notification permission from the OS.
 * Must be called before sending notifications.
 */
export async function requestNotificationPermissionsAsync() {
  if (Platform.OS == "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });

    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let resultingStatus = existingStatus;

    if (existingStatus != "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      resultingStatus = status;
    }

    return resultingStatus;
  }
}

/**
 * Immediately sends a push notification to the device with the given parameters.
 * Fetches the user's AI context to personalise the notification body.
 * @param title The header for the notification to send.
 * @param body The content of the notification to send.
 */
export async function sendLocalNotificationAsync(title: string, body: string) {
  // Fetch user context for personalisation
  const context = await fetchUserContext()

  // Append context to body if it exists
  const personalisedBody = context
    ? `${body}\n\n${context}`
    : body

  await Notifications.scheduleNotificationAsync({
    content: {
      title: title,
      body: personalisedBody,
      data: { route: "SomeSpecificScreen" },
    },
    trigger: null,
  });
}