import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, Medal, Award } from "lucide-react";

interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar?: string;
  points: number;
  weightLost: number;
}

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  currentUserId?: number;
}

export default function Leaderboard({ entries, currentUserId }: LeaderboardProps) {
  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-warning" />;
    if (rank === 2) return <Medal className="h-5 w-5 text-muted-foreground" />;
    if (rank === 3) return <Award className="h-5 w-5 text-warning/70" />;
    return null;
  };

  return (
    <Card className="p-6" data-testid="card-leaderboard">
      <h3 className="text-lg font-semibold text-foreground mb-4 font-[Outfit]">
        Leaderboard
      </h3>

      <div className="space-y-3">
        {entries.map((entry) => (
          <div
            key={entry.rank}
            className={`flex items-center gap-3 p-3 rounded-lg hover-elevate ${
              entry.rank === currentUserId ? "bg-primary/10" : ""
            }`}
            data-testid={`leaderboard-entry-${entry.rank}`}
          >
            <div className="flex items-center justify-center w-8 h-8">
              {getRankIcon(entry.rank) || (
                <span className="text-sm font-bold text-muted-foreground">
                  {entry.rank}
                </span>
              )}
            </div>

            <Avatar className="h-10 w-10">
              <AvatarImage src={entry.avatar} />
              <AvatarFallback className="bg-muted text-muted-foreground">
                {entry.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground truncate">
                {entry.name}
              </p>
              <p className="text-sm text-muted-foreground">
                {entry.weightLost}kg lost
              </p>
            </div>

            <div className="text-right">
              <p className="font-bold text-primary tabular-nums">
                {entry.points.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">points</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
