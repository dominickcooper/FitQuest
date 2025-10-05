import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import BadgeCard from "@/components/BadgeCard";
import { Award, Target, Zap, Trophy, Flame, Star, Mountain, Rocket, Crown, Heart } from "lucide-react";

export default function BadgesPage() {
  const [filter, setFilter] = useState<"all" | "unlocked" | "locked">("all");

  //todo: remove mock functionality
  const badges = [
    { icon: Award, name: "First Steps", description: "Log your first weight", unlocked: true },
    { icon: Target, name: "Consistent", description: "3-day streak", unlocked: true },
    { icon: Flame, name: "Week Warrior", description: "7-day streak", unlocked: false, progress: 5, maxProgress: 7 },
    { icon: Zap, name: "Active", description: "10k steps in a day", unlocked: false, progress: 8234, maxProgress: 10000 },
    { icon: Trophy, name: "Goal Getter", description: "Reach weight goal", unlocked: false },
    { icon: Star, name: "Point Master", description: "Earn 5000 points", unlocked: true },
    { icon: Mountain, name: "Climber", description: "Reach level 10", unlocked: false, progress: 8, maxProgress: 10 },
    { icon: Rocket, name: "Speed Demon", description: "Lose 5kg in a month", unlocked: false },
    { icon: Crown, name: "Champion", description: "30-day streak", unlocked: false },
    { icon: Heart, name: "Health Hero", description: "Track 100 entries", unlocked: true },
  ];

  const filteredBadges = badges.filter((badge) => {
    if (filter === "unlocked") return badge.unlocked;
    if (filter === "locked") return !badge.unlocked;
    return true;
  });

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground font-[Outfit]">Badges</h1>
        <div className="text-sm text-muted-foreground">
          {badges.filter((b) => b.unlocked).length} / {badges.length} unlocked
        </div>
      </div>

      <Tabs value={filter} onValueChange={(v) => setFilter(v as any)} className="w-full">
        <TabsList className="grid w-full grid-cols-3" data-testid="tabs-badge-filter">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="unlocked">Unlocked</TabsTrigger>
          <TabsTrigger value="locked">Locked</TabsTrigger>
        </TabsList>

        <TabsContent value={filter} className="mt-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredBadges.map((badge) => (
              <BadgeCard key={badge.name} {...badge} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
