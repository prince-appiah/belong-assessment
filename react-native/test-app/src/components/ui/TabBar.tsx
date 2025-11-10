import { useNavigation, useRoute } from "@react-navigation/native";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { THEME } from "../../constants/theme";

const TABS = [
  { name: "index", label: "Challenges", icon: "🎵" },
  { name: "achievements", label: "Achievements", icon: "🏆" },
  { name: "leaderboard", label: "Leaderboard", icon: "📊" },
  { name: "history", label: "History", icon: "🕔" },
  { name: "profile", label: "Profile", icon: "👤" },
];

export const TabBar = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const navigateTo = (screenName: string) => {
    navigation.navigate(screenName as never);
  };

  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const isActive = route.name === tab.name;
        return (
          <TouchableOpacity key={tab.name} onPress={() => navigateTo(tab.name)} style={styles.tab}>
            <Text style={[styles.icon, { opacity: isActive ? 1 : 0.5 }]}>{tab.icon}</Text>
            <Text style={[styles.label, { color: isActive ? THEME.colors.primary : THEME.colors.text.secondary }]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: THEME.colors.background,
    borderTopColor: THEME.colors.border,
    borderTopWidth: 1,
    paddingVertical: THEME.spacing.sm,
  },
  tab: {
    alignItems: "center",
  },
  icon: {
    fontSize: THEME.fonts.sizes.xl,
  },
  label: {
    fontSize: THEME.fonts.sizes.xs,
  },
});
