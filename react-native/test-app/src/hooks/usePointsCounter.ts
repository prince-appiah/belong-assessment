import { useEffect } from "react";
import { useProgress } from "react-native-track-player";
import { useMusicStore } from "../stores/musicStore";
import { useUserStore } from "../stores/userStore";

export const usePointsCounter = () => {
  const progress = useProgress();
  const updateProgress = useMusicStore((state) => state.updateProgress);
  const markChallengeComplete = useMusicStore((state) => state.markChallengeComplete);
  const addPoints = useUserStore((state) => state.addPoints);
  const completeChallenge = useUserStore((state) => state.completeChallenge);

  useEffect(() => {
    const { currentTrack } = useMusicStore.getState();

    if (currentTrack && progress.position > 0 && progress.duration > 0) {
      // Calculate progress percentage
      const progressPercentage = (progress.position / progress.duration) * 100;
      updateProgress(currentTrack.id, progressPercentage);

      // Check if track is completed (95% threshold)
      if (progressPercentage >= 95 && !currentTrack.completed) {
        markChallengeComplete(currentTrack.id);
        completeChallenge(currentTrack.id);
        addPoints(currentTrack.points);
      }
    }
  }, [progress.position, progress.duration, updateProgress, markChallengeComplete, addPoints, completeChallenge]);
};
