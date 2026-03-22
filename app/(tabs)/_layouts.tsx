import { Tabs } from "expo-router";
// Make sure to install lucide-react-native, not lucide-react
import { FileText, PieChart, User, Wallet } from "lucide-react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#A67B5B",
        tabBarInactiveTintColor: "rgba(166, 123, 91, 0.6)", // #A67B5B at 60% opacity
        tabBarStyle: {
          backgroundColor: "#E4D5B4",
          borderTopColor: "#A67B5B",
          borderTopWidth: 2,
          height: 80, // slightly taller for safe area on mobile
          paddingBottom: 20,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="budgets"
        options={{
          title: "Budget",
          tabBarIcon: ({ color, size }) => (
            <Wallet size={size} color={color} strokeWidth={2.5} />
          ),
        }}
      />
      <Tabs.Screen
        name="spending"
        options={{
          title: "Spending",
          tabBarIcon: ({ color, size }) => (
            <PieChart size={size} color={color} strokeWidth={2.5} />
          ),
        }}
      />
      <Tabs.Screen
        name="recap"
        options={{
          title: "Recap",
          tabBarIcon: ({ color, size }) => (
            <FileText size={size} color={color} strokeWidth={2.5} />
          ),
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: "Account",
          tabBarIcon: ({ color, size }) => (
            <User size={size} color={color} strokeWidth={2.5} />
          ),
        }}
      />
    </Tabs>
  );
}
