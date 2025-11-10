import React from "react";
import { StyleSheet, Text } from "react-native";
import { THEME } from "../../constants/theme";
import { GlassCard } from "../ui/GlassCard";

type AchievementCardProps = {
  title: string;
  unlocked: boolean;
  icon: string;
};

export const AchievementCard = ({ title, unlocked, icon }: AchievementCardProps) => {
  return (
    <GlassCard style={StyleSheet.flatten([styles.container, { opacity: unlocked ? 1 : 0.5 }])}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.title}>{title}</Text>
    </GlassCard>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: THEME.spacing.lg,
    alignItems: "center",
    marginBottom: THEME.spacing.md,
    flexDirection: "column",
    justifyContent: "center",
  },
  icon: {
    fontSize: THEME.fonts.sizes.xxl,
    marginBottom: THEME.spacing.md,
    textAlign: "center",
  },
  title: {
    fontSize: THEME.fonts.sizes.lg,
    fontWeight: "bold",
    color: THEME.colors.text.primary,
    textAlign: "center",
  },
});
