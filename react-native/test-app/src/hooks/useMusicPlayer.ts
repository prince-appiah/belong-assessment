// useMusicPlayer hook - Integrates react-native-track-player with Zustand
import { useCallback, useEffect, useState } from "react";
import TrackPlayer, {
  Event,
  State,
  usePlaybackState,
  useProgress,
  useTrackPlayerEvents,
} from "react-native-track-player";
import { setupTrackPlayer } from "../services/audioService";
import { selectCurrentTrack, selectIsPlaying, useMusicStore } from "../stores/musicStore";
import type { MusicChallenge, UseMusicPlayerReturn } from "../types";

export const useMusicPlayer = (): UseMusicPlayerReturn => {
  // TrackPlayer hooks
  const playbackState = usePlaybackState();
  const progress = useProgress();

  // Local state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Zustand store selectors
  const currentTrack = useMusicStore(selectCurrentTrack);
  const isPlaying = useMusicStore(selectIsPlaying);
  const setCurrentTrack = useMusicStore((state) => state.setCurrentTrack);
  const setIsPlaying = useMusicStore((state) => state.setIsPlaying);
  const setCurrentPosition = useMusicStore((state) => state.setCurrentPosition);

  // Track playback state changes
  useEffect(() => {
    // Some versions of usePlaybackState may return an object, so extract value if needed
    let stateValue: any = playbackState;
    if (typeof playbackState === "object" && playbackState !== null && "state" in playbackState) {
      stateValue = playbackState.state;
    }
    const isCurrentlyPlaying = stateValue === State.Playing;
    if (isCurrentlyPlaying !== useMusicStore.getState().isPlaying) {
      setIsPlaying(isCurrentlyPlaying);
    }
  }, [playbackState, setIsPlaying]);

  // Update position in the store
  useEffect(() => {
    if (currentTrack && progress.position > 0) {
      setCurrentPosition(progress.position);
    }
  }, [progress.position, currentTrack, setCurrentPosition]);

  // Handle track player events
  useTrackPlayerEvents([Event.PlaybackError], (event) => {
    if (event.type === Event.PlaybackError) {
      setError(`Playback error: ${event.message}`);
      setLoading(false);
    }
  });

  const play = useCallback(
    async (track: MusicChallenge) => {
      await setupTrackPlayer();
      try {
        setLoading(true);
        setError(null);

        // Reset and add new track
        await TrackPlayer.reset();
        await TrackPlayer.add({
          id: track.id,
          url: track.audioUrl,
          title: track.title,
          artist: track.artist,
          duration: track.duration,
        });

        // Start playback
        await TrackPlayer.play();
        setCurrentTrack(track);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Playback failed";
        setError(errorMessage);
        console.error("TrackPlayer error:", err);
      } finally {
        setLoading(false);
      }
    },
    [setCurrentTrack]
  );

  const pause = useCallback(async () => {
    try {
      await TrackPlayer.pause();
    } catch (err) {
      console.error("Pause error:", err);
    }
  }, []);

  const seekTo = useCallback(async (seconds: number) => {
    try {
      await TrackPlayer.seekTo(seconds);
    } catch (err) {
      console.error("Seek error:", err);
    }
  }, []);

  const resume = useCallback(async () => {
    try {
      await TrackPlayer.play();
    } catch (err) {
      console.error("Resume error:", err);
    }
  }, []);

  // Extract value for isPlaying return as well
  let stateValue: any = playbackState;
  if (typeof playbackState === "object" && playbackState !== null && "state" in playbackState) {
    stateValue = playbackState.state;
  }
  return {
    isPlaying: stateValue === State.Playing,
    currentTrack,
    currentPosition: progress.position,
    duration: progress.duration,
    play,
    pause,
    seekTo,
    resume,
    loading,
    error,
  };
};
