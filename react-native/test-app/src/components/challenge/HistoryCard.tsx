import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GlassCard } from '../ui/GlassCard';
import { THEME } from '../../constants/theme';
import { MusicChallenge } from '../../types';

type HistoryCardProps = {
  challenge: MusicChallenge;
};

export const HistoryCard = ({ challenge }: HistoryCardProps) => {
  return (
    <GlassCard style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{challenge.title}</Text>
        <Text style={styles.points}>{challenge.points} points</Text>
      </View>
      <Text style={styles.artist}>{challenge.artist}</Text>
      <Text style={styles.date}>{new Date(challenge.completedAt).toLocaleDateString()}</Text>
    </GlassCard>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: THEME.spacing.lg,
    marginBottom: THEME.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.sm,
  },
  title: {
    fontSize: THEME.fonts.sizes.lg,
    fontWeight: 'bold',
    color: THEME.colors.text.primary,
  },
  points: {
    fontSize: THEME.fonts.sizes.md,
    color: THEME.colors.accent,
  },
  artist: {
    fontSize: THEME.fonts.sizes.md,
    color: THEME.colors.text.secondary,
    marginBottom: THEME.spacing.sm,
  },
  date: {
    fontSize: THEME.fonts.sizes.sm,
    color: THEME.colors.text.tertiary,
  },
});
