import React from 'react';
import { Text, StyleSheet, FlatList } from 'react-native';
import { useUserStore, selectCompletedChallenges } from '../../stores/userStore';
import { useMusicStore, selectChallenges } from '../../stores/musicStore';
import { THEME } from '../../constants/theme';
import { HistoryCard } from '../../components/challenge/HistoryCard';
import { MusicChallenge } from '../../types';
import { Header } from '../../components/ui/Header';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HistoryScreen() {
  const completedChallengesIds = useUserStore(selectCompletedChallenges);
  const challenges = useMusicStore(selectChallenges);

  const completedChallenges = challenges.filter((challenge) =>
    completedChallengesIds.includes(challenge.id)
  );

  const renderItem = ({ item }: { item: MusicChallenge }) => (
    <HistoryCard challenge={item} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={completedChallenges}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<Header title="Listening History" />}
        ListEmptyComponent={
          <Text style={styles.noHistory}>
            You haven't completed any challenges yet.
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    paddingHorizontal: THEME.spacing.md,
  },
  noHistory: {
    fontSize: THEME.fonts.sizes.sm,
    color: THEME.colors.text.tertiary,
    textAlign: 'center',
    fontStyle: 'italic',
    padding: THEME.spacing.md,
  },
});
