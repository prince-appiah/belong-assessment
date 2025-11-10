import { create } from 'zustand';
import { Challenge, challenges } from '../challenge/challenge';

type ChallengeState = {
  challenges: Challenge[];
  completedChallenges: Challenge[];
  completeChallenge: (challenge: Challenge) => void;
};

export const useChallengeStore = create<ChallengeState>((set) => ({
  challenges: challenges,
  completedChallenges: [],
  completeChallenge: (challenge) =>
    set((state) => ({
      challenges: state.challenges.filter((c) => c.id !== challenge.id),
      completedChallenges: [...state.completedChallenges, { ...challenge, completed: true }],
    })),
}));

export const selectTotalPoints = (state: ChallengeState) =>
  state.completedChallenges.reduce((total, challenge) => total + challenge.points, 0);
