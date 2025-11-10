import React from 'react';
import { Text, StyleSheet, ScrollView } from 'react-native';
import { useUserStore, selectTotalPoints, selectCompletedChallenges } from '../../stores/userStore';
import { useMusicStore, selectChallenges } from '../../stores/musicStore';
import { THEME } from '../../constants/theme';
import { AchievementCard } from '../../components/challenge/AchievementCard';
import { Header } from '../../components/ui/Header';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AchievementsScreen() {
  const totalPoints = useUserStore(selectTotalPoints);
  const completedChallenges = useUserStore(selectCompletedChallenges);
  const challenges = useMusicStore(selectChallenges);

  const totalChallenges = challenges.length;
  const completionRate = totalChallenges > 0 ? (completedChallenges.length / totalChallenges) * 100 : 0;

  const achievements = [
    {
      id: 1,
      title: 'First 100 Points!',
      unlocked: totalPoints >= 100,
      icon: '🏆',
    },
    {
      id: 2,
      title: 'Music Lover',
      unlocked: completedChallenges.length >= 1,
      icon: '🎵',
    },
    {
      id: 3,
      title: 'Perfect Score!',
      unlocked: completionRate >= 100,
      icon: '🌟',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Header title="Achievements" />
        {achievements.map((achievement) => (
          <AchievementCard
            key={achievement.id}
            title={achievement.title}
            unlocked={achievement.unlocked}
            icon={achievement.icon}
          />
        ))}
        {achievements.every((a) => !a.unlocked) && (
          <Text style={styles.noAchievements}>
            Complete challenges to unlock achievements!
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    paddingHorizontal: THEME.spacing.md,
  },
  noAchievements: {
    fontSize: THEME.fonts.sizes.sm,
    color: THEME.colors.text.tertiary,
    textAlign: 'center',
    fontStyle: 'italic',
    padding: THEME.spacing.md,
  },
});
