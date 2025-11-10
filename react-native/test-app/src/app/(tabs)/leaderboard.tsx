import React from 'react';
import { StyleSheet, FlatList } from 'react-native';
import { THEME } from '../../constants/theme';
import { LeaderboardCard } from '../../components/challenge/LeaderboardCard';
import { useUserStore, selectTotalPoints } from '../../stores/userStore';
import { Header } from '../../components/ui/Header';
import { SafeAreaView } from 'react-native-safe-area-context';

const LEADERBOARD_DATA = [
  { id: '1', name: 'Player 1', points: 1500 },
  { id: '2', name: 'Player 2', points: 1200 },
  { id: '3', name: 'Player 3', points: 1100 },
  { id: '5', name: 'Player 5', points: 900 },
  { id: '6', name: 'Player 6', points: 800 },
  { id: '7', name: 'Player 7', points: 700 },
  { id: '8', name: 'Player 8', points: 600 },
  { id: '9', name: 'Player 9', points: 500 },
  { id: '10', name: 'Player 10', points: 400 },
];

export default function LeaderboardScreen() {
  const totalPoints = useUserStore(selectTotalPoints);
  const leaderboardData = [
    ...LEADERBOARD_DATA,
    { id: '4', name: 'You', points: totalPoints },
  ].sort((a, b) => b.points - a.points);

  const renderItem = ({ item, index }: { item: any; index: number }) => (
    <LeaderboardCard
      rank={index + 1}
      name={item.name}
      points={item.points}
      isUser={item.name === 'You'}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={leaderboardData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<Header title="Leaderboard" />}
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
});
