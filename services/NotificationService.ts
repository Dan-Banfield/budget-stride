import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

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

export async function sendLocalNotificationAsync(title: string, body: string) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: title,
      body: body,
      data: { route: "SomeSpecificScreen" },
    },
    trigger: null,
  });
}