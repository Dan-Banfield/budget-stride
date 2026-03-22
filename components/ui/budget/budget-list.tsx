import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { mockBudgets } from "../../../data/mockData/mockdata";

type SortOption = "Highest Value" | "Lowest Value" | "Newest" | "Oldest" | "Alphabetical";

export default function BudgetOverlook() {
  const router = useRouter();
  const [sortBy, setSortBy] = useState<SortOption>("Newest");
  const [showSortModal, setShowSortModal] = useState(false);
  const sortOptions: SortOption[] = ["Highest Value", "Lowest Value", "Newest", "Oldest", "Alphabetical"];

  const sortedBudgets = [...mockBudgets].sort((a, b) => {
    switch (sortBy) {
      case "Highest Value": return b.amount - a.amount;
      case "Lowest Value": return a.amount - b.amount;
      case "Newest": return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case "Oldest": return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      case "Alphabetical": return a.name.localeCompare(b.name);
      default: return 0;
    }
  });

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5DC" }}>
      {/* Top Bar */}
      <View style={{ padding: 16, paddingTop: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: "#E4D5B4" }}>
        <Text style={{ fontSize: 20, fontWeight: "600", color: "#A67B5B" }}>Budget Overview</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Pressable onPress={() => setShowSortModal(true)}>
            <Text style={{ color: "#A67B5B", fontWeight: "600" }}>{sortBy}</Text>
          </Pressable>
          <Pressable onPress={() => router.push("/budgets/add" as any)} style={{ backgroundColor: "#A67B5B", padding: 8, borderRadius: 25 }}>
            <Feather name="plus" color="#F5F5DC" size={24} />
          </Pressable>
        </View>
      </View>

      {/* Budget List */}
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        {sortedBudgets.map((budget) => (
          <Pressable
            key={budget.id}
            onPress={() => router.push(`/budgets/${budget.id}` as any)}
            style={{ backgroundColor: "#E4D5B4", padding: 20, borderRadius: 12 }}
          >
            <Text style={{ color: "#A67B5B", fontWeight: "700", fontSize: 18 }}>{budget.name}</Text>
            <Text style={{ color: "#A67B5B", marginTop: 4 }}>£{budget.amount.toLocaleString()}</Text>
          </Pressable>
        ))}
        {sortedBudgets.length === 0 && (
          <Text style={{ textAlign: "center", paddingVertical: 32, color: "#A67B5B" }}>No budgets yet. Click + to add one!</Text>
        )}
      </ScrollView>

      {/* Sort Modal */}
      <Modal visible={showSortModal} transparent animationType="slide">
        <Pressable style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' }} onPress={() => setShowSortModal(false)}>
          <View style={{ backgroundColor: "#F5F5DC", borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 24 }}>
            <Text style={{ fontSize: 18, fontWeight: "700", color: "#A67B5B", marginBottom: 16 }}>Sort By</Text>
            {sortOptions.map(option => (
              <Pressable key={option} onPress={() => { setSortBy(option); setShowSortModal(false); }} style={{ paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#A67B5B20' }}>
                <Text style={{ color: "#A67B5B", fontSize: 16, fontWeight: sortBy === option ? "700" : "400" }}>{option}</Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}