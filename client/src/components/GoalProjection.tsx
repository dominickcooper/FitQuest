import { Card } from "@/components/ui/card";
import { Target, TrendingDown, Calendar } from "lucide-react";
import { format, addDays } from "date-fns";

interface GoalProjectionProps {
  currentWeight: number;
  goalWeight: number;
  avgWeeklyLoss: number;
  unit?: "kg" | "lbs";
}

export default function GoalProjection({
  currentWeight,
  goalWeight,
  avgWeeklyLoss,
  unit = "kg",
}: GoalProjectionProps) {
  const weightToLose = currentWeight - goalWeight;
  const weeksToGoal = Math.ceil(weightToLose / avgWeeklyLoss);
  const projectedDate = addDays(new Date(), weeksToGoal * 7);

  return (
    <Card className="p-6" data-testid="card-goal-projection">
      <div className="flex items-center gap-2 mb-4">
        <Target className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground font-[Outfit]">
          Goal Projection
        </h3>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Current Weight</span>
          <span className="text-lg font-bold text-foreground tabular-nums">
            {currentWeight}{unit}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Goal Weight</span>
          <span className="text-lg font-bold text-success tabular-nums">
            {goalWeight}{unit}
          </span>
        </div>

        <div className="border-t pt-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">
              At your current rate ({avgWeeklyLoss}{unit}/week)
            </span>
          </div>

          <div className="bg-muted rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Estimated Goal Date
              </span>
            </div>
            <p className="text-2xl font-bold text-primary font-[Outfit]">
              {format(projectedDate, "MMM d, yyyy")}
            </p>
            <p className="text-sm text-muted-foreground">
              {weeksToGoal} weeks to go
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
