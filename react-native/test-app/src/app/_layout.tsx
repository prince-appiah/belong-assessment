// Root layout for Expo Router

import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import React, { useEffect, useState } from "react";
import TrackPlayer from "react-native-track-player";
import { ErrorBoundary } from "../components/ErrorBoundary";
import { SplashScreen } from "../components/ui/SplashScreen";
import { ensureTrackPlayer } from "../services/audioService";
import { useUserStore } from "../stores/userStore";

export default function RootLayout() {
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const syncPoints = useUserStore((state) => state.syncPoints);
  const [fontsLoaded, fontError] = useFonts({});
  console.log("🚀 ~ RootLayout ~ fontError:", fontError);
  console.log("🚀 ~ RootLayout ~ fontsLoaded:", fontsLoaded);

  useEffect(() => {
    const setup = async () => {
      try {
        // Register the playback service first
        TrackPlayer.registerPlaybackService(() => require("../services/playbackService"));

        // Then initialize TrackPlayer when app starts
        await ensureTrackPlayer();
        setIsPlayerReady(true);
        syncPoints();
      } catch (error) {
        console.error("Failed to setup TrackPlayer:", error);
      }
    };

    setup();
  }, [syncPoints]);

  if (!isPlayerReady || !fontsLoaded) {
    return <SplashScreen />;
  }

  return (
    <ErrorBoundary>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="(modals)"
          options={{
            presentation: "modal",
            headerShown: false,
          }}
        />
      </Stack>
    </ErrorBoundary>
  );
}
