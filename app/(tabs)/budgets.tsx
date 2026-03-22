import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function BudgetsScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F5DC" }}>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: "#A67B5B", fontSize: 18 }}>
          //TODO: Add budgets page!
        </Text>
      </View>
    </SafeAreaView>
  );
}
