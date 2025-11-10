import React from "react";
import { StyleSheet, Text } from "react-native";
import { THEME } from "../../constants/theme";
import { GlassCard } from "../ui/GlassCard";

type LeaderboardCardProps = {
  rank: number;
  name: string;
  points: number;
  isUser: boolean;
};

export const LeaderboardCard = ({ rank, name, points, isUser }: LeaderboardCardProps) => {
  return (
    <GlassCard style={StyleSheet.flatten([styles.container, isUser && styles.userContainer])}>
      <Text style={[styles.rank, isUser && styles.userText]}>{rank}</Text>
      <Text style={[styles.name, isUser && styles.userText]}>{name}</Text>
      <Text style={[styles.points, isUser && styles.userText]}>{points} points</Text>
    </GlassCard>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: THEME.spacing.md,
    marginBottom: THEME.spacing.md,
  },
  userContainer: {
    backgroundColor: THEME.colors.primary,
  },
  rank: {
    fontSize: THEME.fonts.sizes.lg,
    fontWeight: "bold",
    color: THEME.colors.text.primary,
    marginRight: THEME.spacing.md,
  },
  name: {
    fontSize: THEME.fonts.sizes.lg,
    color: THEME.colors.text.primary,
    flex: 1,
  },
  points: {
    fontSize: THEME.fonts.sizes.lg,
    color: THEME.colors.accent,
  },
  userText: {
    color: THEME.colors.text.primary,
  },
});
