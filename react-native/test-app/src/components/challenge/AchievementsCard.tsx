import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GlassCard } from '../ui/GlassCard';
import { THEME } from '../../constants/theme';

type AchievementsCardProps = {
  totalPoints: number;
  completedChallenges: number;
  completionRate: number;
};

export const AchievementsCard = ({
  totalPoints,
  completedChallenges,
  completionRate,
}: AchievementsCardProps) => {
  return (
    <GlassCard style={styles.achievementsCard}>
      <Text style={styles.sectionTitle}>Achievements</Text>

      {totalPoints >= 100 && (
        <View style={styles.achievement}>
          <Text style={styles.achievementIcon}>🏆</Text>
          <Text style={styles.achievementText}>First 100 Points!</Text>
        </View>
      )}

      {completedChallenges >= 1 && (
        <View style={styles.achievement}>
          <Text style={styles.achievementIcon}>🎵</Text>
          <Text style={styles.achievementText}>Music Lover</Text>
        </View>
      )}

      {completionRate >= 100 && (
        <View style={styles.achievement}>
          <Text style={styles.achievementIcon}>🌟</Text>
          <Text style={styles.achievementText}>Perfect Score!</Text>
        </View>
      )}

      {totalPoints === 0 && completedChallenges === 0 && (
        <Text style={styles.noAchievements}>
          Complete challenges to unlock achievements!
        </Text>
      )}
    </GlassCard>
  );
};

const styles = StyleSheet.create({
  achievementsCard: {
    marginBottom: THEME.spacing.xl,
  },
  sectionTitle: {
    fontSize: THEME.fonts.sizes.lg,
    fontWeight: 'bold',
    color: THEME.colors.text.primary,
    marginBottom: THEME.spacing.md,
  },
  achievement: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: THEME.spacing.sm,
  },
  achievementIcon: {
    fontSize: THEME.fonts.sizes.xl,
    marginRight: THEME.spacing.md,
  },
  achievementText: {
    fontSize: THEME.fonts.sizes.md,
    color: THEME.colors.text.primary,
  },
  noAchievements: {
    fontSize: THEME.fonts.sizes.sm,
    color: THEME.colors.text.tertiary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
