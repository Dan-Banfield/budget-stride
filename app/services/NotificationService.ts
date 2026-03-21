import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

/**
 * Requests the notification permission from the OS.
 * Must be called before sending notifications.
 */
export async function requestNotificationPermissions() {
  if (Platform.OS == "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "",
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
