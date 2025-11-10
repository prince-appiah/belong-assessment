// Profile screen - User progress and stats
import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { useMusicStore, selectChallenges } from '../../stores/musicStore';
import { useUserStore, selectTotalPoints, selectCompletedChallenges } from '../../stores/userStore';
import { THEME } from '../../constants/theme';
import { StatsCard } from '../../components/challenge/StatsCard';
import { ChallengeProgress } from '../../components/challenge/ChallengeProgress';
import { AchievementsCard } from '../../components/challenge/AchievementsCard';
import { Header } from '../../components/ui/Header';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const challenges = useMusicStore(selectChallenges);
  const totalPoints = useUserStore(selectTotalPoints);
  const completedChallenges = useUserStore(selectCompletedChallenges);

  const totalChallenges = challenges.length;
  const completionRate = totalChallenges > 0 ? (completedChallenges.length / totalChallenges) * 100 : 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <Header title="Your Progress" />

        {/* Stats Overview */}
        <StatsCard
          totalPoints={totalPoints}
          completedChallenges={completedChallenges.length}
          completionRate={completionRate}
        />

        {/* Challenge Progress */}
        <ChallengeProgress
          challenges={challenges}
          completedChallenges={completedChallenges}
        />

        {/* Achievements */}
        <AchievementsCard
          totalPoints={totalPoints}
          completedChallenges={completedChallenges.length}
          completionRate={completionRate}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  container: {
    paddingHorizontal: THEME.spacing.md,
  },
});