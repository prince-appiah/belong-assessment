import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GlassCard } from '../ui/GlassCard';
import { THEME } from '../../constants/theme';
import { MusicChallenge } from '../../types';

type ChallengeProgressProps = {
  challenges: MusicChallenge[];
  completedChallenges: string[];
};

export const ChallengeProgress = ({
  challenges,
  completedChallenges,
}: ChallengeProgressProps) => {
  return (
    <GlassCard style={styles.progressCard}>
      <Text style={styles.sectionTitle}>Challenge Progress</Text>
      {challenges.map((challenge) => {
        const isCompleted = completedChallenges.includes(challenge.id);
        return (
          <View key={challenge.id} style={styles.challengeItem}>
            <View style={styles.challengeHeader}>
              <Text style={styles.challengeTitle}>{challenge.title}</Text>
              <Text
                style={[
                  styles.challengeStatus,
                  {
                    color: isCompleted
                      ? THEME.colors.secondary
                      : THEME.colors.text.secondary,
                  },
                ]}
              >
                {isCompleted ? '✅' : '⏳'}
              </Text>
            </View>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${challenge.progress}%` },
                ]}
              />
            </View>
            <Text style={styles.progressText}>
              {Math.round(challenge.progress)}% • {challenge.points} points
            </Text>
          </View>
        );
      })}
    </GlassCard>
  );
};

const styles = StyleSheet.create({
  progressCard: {
    marginBottom: THEME.spacing.md,
  },
  sectionTitle: {
    fontSize: THEME.fonts.sizes.lg,
    fontWeight: 'bold',
    color: THEME.colors.text.primary,
    marginBottom: THEME.spacing.md,
  },
  challengeItem: {
    marginBottom: THEME.spacing.md,
  },
  challengeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: THEME.spacing.xs,
  },
  challengeTitle: {
    fontSize: THEME.fonts.sizes.md,
    color: THEME.colors.text.primary,
  },
  challengeStatus: {
    fontSize: THEME.fonts.sizes.lg,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: THEME.spacing.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: THEME.colors.accent,
    borderRadius: 3,
  },
  progressText: {
    fontSize: THEME.fonts.sizes.sm,
    color: THEME.colors.text.secondary,
  },
});
