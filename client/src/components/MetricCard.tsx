import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  value: number;
  unit: string;
  goal?: number;
  color?: "primary" | "success" | "warning";
}

export default function MetricCard({
  icon: Icon,
  label,
  value,
  unit,
  goal,
  color = "primary",
}: MetricCardProps) {
  const progress = goal ? (value / goal) * 100 : 0;
  const colorClasses = {
    primary: "text-primary bg-primary/10",
    success: "text-success bg-success/10",
    warning: "text-warning bg-warning/10",
  };

  return (
    <Card className="p-4 space-y-3" data-testid={`card-metric-${label.toLowerCase().replace(/\s/g, '-')}`}>
      <div className="flex items-center justify-between">
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-2xl font-bold text-foreground tabular-nums">
          {value.toLocaleString()}
          <span className="text-sm font-normal text-muted-foreground ml-1">
            {unit}
          </span>
        </p>
      </div>
      {goal && (
        <div className="space-y-1">
          <Progress value={progress} className="h-2" />
          <p className="text-xs text-muted-foreground">
            Goal: {goal.toLocaleString()} {unit}
          </p>
        </div>
      )}
    </Card>
  );
}
