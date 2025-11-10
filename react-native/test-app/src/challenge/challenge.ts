export type Challenge = {
  id: number;
  title: string;
  description: string;
  points: number;
  completed: boolean;
};

export const challenges: Challenge[] = [
  {
    id: 1,
    title: 'Listen to 5 songs',
    description: 'Listen to 5 songs to earn 10 points',
    points: 10,
    completed: false,
  },
  {
    id: 2,
    title: 'Listen to 10 songs',
    description: 'Listen to 10 songs to earn 20 points',
    points: 20,
    completed: false,
  },
  {
    id: 3,
    title: 'Listen to 20 songs',
    description: 'Listen to 20 songs to earn 50 points',
    points: 50,
    completed: false,
  },
];
