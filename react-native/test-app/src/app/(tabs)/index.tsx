// Home screen - Challenge list (Expo Router)
import { router } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, Text } from "react-native";
import TrackPlayer from "react-native-track-player";
import { ChallengeCard } from "../../components/challenge/ChallengeCard";
import { Header } from "../../components/ui/Header";
import { THEME } from "../../constants/theme";
import { useMusicPlayer } from "../../hooks/useMusicPlayer";
import { selectChallenges, selectCurrentTrack, selectIsPlaying, useMusicStore } from "../../stores/musicStore";
import type { MusicChallenge } from "../../types";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const challenges = useMusicStore(selectChallenges);
  const currentTrack = useMusicStore(selectCurrentTrack);
  const isPlaying = useMusicStore(selectIsPlaying);
  const setCurrentTrack = useMusicStore((state) => state.setCurrentTrack);
  const { play, resume } = useMusicPlayer();

  const handlePlayChallenge = async (challenge: MusicChallenge) => {
    try {
      if (challenge.completed) {
        // If completed, stop current playback and set the track for viewing
        await TrackPlayer.reset();
        setCurrentTrack(challenge);
      } else if (currentTrack?.id === challenge.id) {
        // If it's the same track, just open the modal
        // If it's paused, resume playback
        if (!isPlaying) {
          await resume();
        }
      } else {
        // If it's a new track, play it
        await play(challenge);
      }
      // Navigate to player modal
      router.push("/(modals)/player");
    } catch (error) {
      console.error("Failed to play challenge:", error);
    }
  };

  const renderChallenge = ({ item }: { item: MusicChallenge }) => (
    <ChallengeCard
      challenge={item}
      onPlay={handlePlayChallenge}
      isCurrentTrack={currentTrack?.id === item.id}
      isPlaying={isPlaying}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={challenges}
        renderItem={renderChallenge}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <>
            <Header title="Music Challenges" />
            <Text style={styles.subtitle}>Complete listening challenges to earn points and unlock achievements</Text>
          </>
        }
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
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
  subtitle: {
    fontSize: THEME.fonts.sizes.sm,
    color: THEME.colors.text.secondary,
    textAlign: "center",
    marginBottom: THEME.spacing.lg,
  },
  listContainer: {
    paddingBottom: THEME.spacing.xl,
  },
});
