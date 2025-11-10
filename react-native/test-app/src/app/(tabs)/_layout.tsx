// Tab layout for main navigation
import { Tabs } from "expo-router";
import React from "react";
import { TabBar } from "../../components/ui/TabBar";

const TABS = [
  { name: "index", label: "Challenges", icon: "🎵" },
  { name: "achievements", label: "Achievements", icon: "🏆" },
  { name: "leaderboard", label: "Leaderboard", icon: "📊" },
  { name: "history", label: "History", icon: "🕔" },
  { name: "profile", label: "Profile", icon: "👤" },
];

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <TabBar />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="achievements" />
      <Tabs.Screen name="leaderboard" />
      <Tabs.Screen name="history" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
