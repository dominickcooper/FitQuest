import BadgeCard from "../BadgeCard";
import { Award } from "lucide-react";

export default function BadgeCardExample() {
  return (
    <div className="grid grid-cols-2 gap-4 max-w-md">
      <BadgeCard
        icon={Award}
        name="First Steps"
        description="Log your first weight"
        unlocked={true}
      />
      <BadgeCard
        icon={Award}
        name="Week Warrior"
        description="7-day streak"
        unlocked={false}
        progress={5}
        maxProgress={7}
      />
    </div>
  );
}
