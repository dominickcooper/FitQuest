import { Progress } from "@/components/ui/progress";
import { Trophy } from "lucide-react";

interface LevelProgressProps {
  level: number;
  currentXP: number;
  nextLevelXP: number;
}

export default function LevelProgress({
  level,
  currentXP,
  nextLevelXP,
}: LevelProgressProps) {
  const progress = (currentXP / nextLevelXP) * 100;

  return (
    <div className="space-y-3" data-testid="display-level">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-primary" />
          <span className="text-lg font-semibold text-foreground font-[Outfit]">
            Level {level}
          </span>
        </div>
        <span className="text-sm text-muted-foreground tabular-nums">
          {currentXP} / {nextLevelXP} XP
        </span>
      </div>
      <Progress value={progress} className="h-3" />
    </div>
  );
}
