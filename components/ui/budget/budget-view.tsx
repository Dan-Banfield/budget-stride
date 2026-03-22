import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Pressable, Text, View } from "react-native";
import { mockBudgets } from "../../../data/mockData/mockdata";

export default function BudgetView() {
  const router = useRouter();
  const { id } = useLocalSearchParams(); 


  const budget = mockBudgets.find((b) => b.id === id);

  if (!budget) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#F5F5DC" }}>
        <Text style={{ color: "#A67B5B" }}>Budget not found</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5DC" }}>
      {/* Top Bar */}
      <View style={{ padding: 16, paddingTop: 60, flexDirection: 'row', alignItems: 'center', backgroundColor: "#E4D5B4" }}>
        <Pressable onPress={() => router.back()} style={{ padding: 8 }}>
          <Feather name="chevron-left" size={24} color="#A67B5B" />
        </Pressable>
        <Text style={{ fontSize: 20, fontWeight: "600", flex: 1, textAlign: "center", color: "#A67B5B" }}>
          {budget.name}
        </Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Budget Details */}
      <View style={{ padding: 32, gap: 24 }}>
        <View>
          <Text style={{ fontSize: 14, marginBottom: 4, color: "#A67B5B", opacity: 0.7 }}>Deadline</Text>
          <Text style={{ fontSize: 18, color: "#A67B5B" }}>
            {new Date(budget.deadline).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })}
          </Text>
        </View>

        <View>
          <Text style={{ fontSize: 14, marginBottom: 4, color: "#A67B5B", opacity: 0.7 }}>Amount to Save</Text>
          <Text style={{ fontSize: 32, fontWeight: "600", color: "#A67B5B" }}>£{budget.amount.toLocaleString()}</Text>
        </View>

        <View>
          <Text style={{ fontSize: 14, marginBottom: 8, color: "#A67B5B", opacity: 0.7 }}>Purpose</Text>
          <Text style={{ fontSize: 16, lineHeight: 24, color: "#A67B5B" }}>{budget.purpose}</Text>
        </View>
      </View>
    </View>
  );
}