import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

/**
 * Requests the notification permission from the OS.
 * Must be called before sending notifications.
 */
export async function requestNotificationPermissionsAsync() {
  if (Platform.OS == "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "Spending Alertsa",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      // Unsure what this refers to, will test and change later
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
 * @param title The header for the notification to send.
 * @param body The content of the notification to send.
 */
export async function sendLocalNotificationAsync(title: string, body: string) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: title,
      body: body,
      data: { route: "SomeSpecificScreen" }, // Useful for deep linking later
    },
    trigger: null,
  });
}
