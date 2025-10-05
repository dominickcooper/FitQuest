import Leaderboard from "../Leaderboard";

export default function LeaderboardExample() {
  const entries = [
    { rank: 1, name: "Mike Johnson", points: 5420, weightLost: 12 },
    { rank: 2, name: "Chris Evans", points: 4890, weightLost: 10 },
    { rank: 3, name: "John Doe", points: 2450, weightLost: 4 },
    { rank: 4, name: "Brad Cooper", points: 2100, weightLost: 3 },
    { rank: 5, name: "Ryan Stone", points: 1850, weightLost: 2.5 },
  ];

  return <Leaderboard entries={entries} currentUserId={3} />;
}
