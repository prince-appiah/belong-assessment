import { useEffect, useState } from "react";
import TrackPlayer, { Capability, State } from "react-native-track-player";

export const usePlayerSetup = () => {
  const [initialized, setInitialized] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const setupPlayer = async () => {
      try {
        const currentState = await TrackPlayer.getState();
        if (currentState !== State.Ready) {
          await TrackPlayer.setupPlayer();
          await TrackPlayer.updateOptions({
            capabilities: [Capability.Play, Capability.Pause, Capability.SeekTo, Capability.SkipToNext],
            compactCapabilities: [Capability.Play, Capability.Pause],
          });
        }
        setInitialized(true);
      } catch (err) {
        console.error("TrackPlayer setup error:", err);
        setError(err instanceof Error ? err.message : "Failed to initialize player");
      }
    };

    setupPlayer();
  }, []);

  return { initialized, error };
};
