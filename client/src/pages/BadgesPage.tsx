import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import BadgeCard from "@/components/BadgeCard";
import { Award, Target, Zap, Trophy, Flame, Star, Mountain, Rocket, Crown, Heart } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "@shared/schema";

const iconMap: Record<string, any> = {
  Award, Target, Zap, Trophy, Flame, Star, Mountain, Rocket, Crown, Heart
};

export default function BadgesPage() {
  const [filter, setFilter] = useState<"all" | "unlocked" | "locked">("all");

  const { data: badgesData = [], isLoading } = useQuery<(Badge & { unlocked: boolean, unlockedAt?: Date })[]>({
    queryKey: ["/api/badges"],
  });

  const badges = badgesData.map(badge => ({
    icon: iconMap[badge.icon] || Award,
    name: badge.name,
    description: badge.description,
    unlocked: badge.unlocked,
  }));

  const filteredBadges = badges.filter((badge) => {
    if (filter === "unlocked") return badge.unlocked;
    if (filter === "locked") return !badge.unlocked;
    return true;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground font-[Outfit]">Badges</h1>
          <Skeleton className="h-5 w-24" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <Skeleton key={i} className="h-40" />
          ))}
        </div>
      </div>
    );
  }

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
