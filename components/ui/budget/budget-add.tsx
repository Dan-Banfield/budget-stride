import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Pressable, ScrollView, Text, TextInput, View } from "react-native";

export default function AddBudget() {
  const router = useRouter();
  const [budgetName, setBudgetName] = useState("");
  const [amount, setAmount] = useState("");
  const [deadline, setDeadline] = useState(""); // Simplified for native
  const [purpose, setPurpose] = useState("");

  const handleAmountChange = (text: string) => {
    const value = text.replace(/[^\d.]/g, "");
    setAmount(value);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5DC" }}>
      {/* Top Bar */}
      <View style={{ padding: 16, paddingTop: 60, flexDirection: 'row', alignItems: 'center', backgroundColor: "#E4D5B4" }}>
        <Pressable onPress={() => router.back()} style={{ padding: 8 }}>
          <Feather name="chevron-left" size={24} color="#A67B5B" />
        </Pressable>
        <Text style={{ fontSize: 20, fontWeight: "600", flex: 1, textAlign: "center", color: "#A67B5B" }}>
          Add a new Budget
        </Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Form */}
      <ScrollView contentContainerStyle={{ padding: 24, gap: 24 }}>
        {/* Budget Name */}
        <View>
          <Text style={{ fontSize: 14, marginBottom: 8, fontWeight: "500", color: "#A67B5B" }}>Budget Name</Text>
          <TextInput
            value={budgetName}
            onChangeText={setBudgetName}
            placeholder="Enter budget name"
            placeholderTextColor="#A67B5B80"
            style={{ backgroundColor: "#E4D5B4", color: "#A67B5B", borderColor: "#A67B5B", borderWidth: 2, padding: 12, borderRadius: 8, fontSize: 16 }}
          />
        </View>

        {/* Amount */}
        <View>
          <Text style={{ fontSize: 14, marginBottom: 8, fontWeight: "500", color: "#A67B5B" }}>Amount</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: "#E4D5B4", borderColor: "#A67B5B", borderWidth: 2, borderRadius: 8 }}>
            <Text style={{ paddingLeft: 12, fontSize: 18, color: "#A67B5B" }}>£</Text>
            <TextInput
              value={amount}
              onChangeText={handleAmountChange}
              placeholder="0.00"
              keyboardType="decimal-pad"
              placeholderTextColor="#A67B5B80"
              style={{ flex: 1, color: "#A67B5B", padding: 12, fontSize: 16 }}
            />
          </View>
        </View>

        {/* Deadline (Simplified) */}
        <View>
          <Text style={{ fontSize: 14, marginBottom: 8, fontWeight: "500", color: "#A67B5B" }}>Deadline</Text>
          <TextInput
            value={deadline}
            onChangeText={setDeadline}
            placeholder="YYYY-MM-DD"
            placeholderTextColor="#A67B5B80"
            style={{ backgroundColor: "#E4D5B4", color: "#A67B5B", borderColor: "#A67B5B", borderWidth: 2, padding: 12, borderRadius: 8, fontSize: 16 }}
          />
        </View>

        {/* Purpose */}
        <View>
          <Text style={{ fontSize: 14, marginBottom: 8, fontWeight: "500", color: "#A67B5B" }}>Purpose</Text>
          <TextInput
            value={purpose}
            onChangeText={setPurpose}
            placeholder="Describe the purpose (max 500 characters)"
            placeholderTextColor="#A67B5B80"
            maxLength={500}
            multiline
            numberOfLines={6}
            style={{ backgroundColor: "#E4D5B4", color: "#A67B5B", borderColor: "#A67B5B", borderWidth: 2, padding: 12, borderRadius: 8, height: 120, textAlignVertical: 'top', fontSize: 16 }}
          />
          <Text style={{ fontSize: 12, marginTop: 4, textAlign: "right", color: "#A67B5B", opacity: 0.7 }}>
            {purpose.length}/500
          </Text>
        </View>

        {/* Submit Button */}
        <Pressable
          style={{ backgroundColor: "#A67B5B", paddingVertical: 16, borderRadius: 8, marginTop: 16 }}
          onPress={() => {
            Alert.alert("Success", "Budget added! (UI only)");
            router.replace("/budgets" as any);
          }}
        >
          <Text style={{ color: "#F5F5DC", textAlign: "center", fontSize: 18, fontWeight: "bold" }}>Add Budget</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}