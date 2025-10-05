import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import PointsDisplay from "@/components/PointsDisplay";
import StreakDisplay from "@/components/StreakDisplay";
import LevelProgress from "@/components/LevelProgress";
import MetricCard from "@/components/MetricCard";
import ProgressGraph from "@/components/ProgressGraph";
import GoalProjection from "@/components/GoalProjection";
import Leaderboard from "@/components/Leaderboard";
import FriendsList from "@/components/FriendsList";
import BadgeCard from "@/components/BadgeCard";
import { Plus, Footprints, Flame as FlameIcon, Activity, TrendingDown, Award, Target, Zap, Trophy, Star, Mountain, Rocket, Crown, Heart } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { User, WeightEntry, Badge } from "@shared/schema";
import { format } from "date-fns";

const iconMap: Record<string, any> = {
  Award, Target, Zap, Trophy, Flame: FlameIcon, Star, Mountain, Rocket, Crown, Heart
};

export default function DashboardPage() {
  const { data: userStats, isLoading: isLoadingStats } = useQuery<User & { weightLost: number, totalEntries: number }>({
    queryKey: ["/api/user/stats"],
  });

  const { data: weightEntries = [], isLoading: isLoadingWeight } = useQuery<WeightEntry[]>({
    queryKey: ["/api/weight"],
  });

  const { data: badges = [], isLoading: isLoadingBadges } = useQuery<(Badge & { unlocked: boolean, unlockedAt?: Date })[]>({
    queryKey: ["/api/badges"],
  });

  const { data: leaderboard = [], isLoading: isLoadingLeaderboard } = useQuery<Array<{ rank: number, name: string, points: number, weightLost: number, isCurrentUser: boolean }>>({
    queryKey: ["/api/leaderboard"],
  });

  const { data: friends = [], isLoading: isLoadingFriends } = useQuery<Array<{ id: number, name: string, streak: number, level: number }>>({
    queryKey: ["/api/friends"],
  });

  const weightData = weightEntries.slice(0, 10).reverse().map(entry => ({
    date: format(new Date(entry.date), "MMM d"),
    weight: entry.weight,
  }));

  const recentBadges = badges.slice(0, 6).map(badge => ({
    icon: iconMap[badge.icon] || Award,
    name: badge.name,
    description: badge.description,
    unlocked: badge.unlocked,
  }));

  const currentWeight = weightEntries[0]?.weight || 0;
  const avgWeeklyLoss = 0.5;

  const isLoading = isLoadingStats || isLoadingWeight || isLoadingBadges;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground font-[Outfit]">Dashboard</h1>
          <Skeleton className="h-10 w-32" />
        </div>
        <Card className="p-6">
          <Skeleton className="h-24 w-full" />
        </Card>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    );
  }

  if (!userStats) {
    return <div className="min-h-screen bg-background p-4 md:p-6">Error loading data</div>;
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground font-[Outfit]">Dashboard</h1>
        <PointsDisplay points={userStats.points} />
      </div>

      <Card className="p-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex-1 space-y-4 w-full">
            <LevelProgress level={userStats.level} currentXP={userStats.points % 1000} nextLevelXP={1000} />
            <StreakDisplay days={userStats.currentStreak} />
          </div>
          <Button size="lg" className="w-full md:w-auto" data-testid="button-log-weight">
            <Plus className="mr-2 h-5 w-5" />
            Log Weight
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard icon={Footprints} label="Steps" value={0} unit="steps" goal={10000} color="primary" />
        <MetricCard icon={FlameIcon} label="Calories" value={0} unit="cal" goal={500} color="warning" />
        <MetricCard icon={Activity} label="Active Minutes" value={0} unit="min" goal={60} color="success" />
        <MetricCard icon={TrendingDown} label="Weight Lost" value={userStats.weightLost} unit={userStats.weightUnit} color="success" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <ProgressGraph data={weightData} goalWeight={userStats.goalWeight || 75} unit={userStats.weightUnit as "kg" | "lbs"} />
        <GoalProjection currentWeight={currentWeight} goalWeight={userStats.goalWeight || 75} avgWeeklyLoss={avgWeeklyLoss} unit={userStats.weightUnit as "kg" | "lbs"} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {isLoadingLeaderboard ? (
          <Skeleton className="h-96" />
        ) : (
          <Leaderboard entries={leaderboard} currentUserId={leaderboard.find(e => e.isCurrentUser)?.rank} />
        )}
        {isLoadingFriends ? (
          <Skeleton className="h-96" />
        ) : (
          <FriendsList friends={friends} />
        )}
      </div>

      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4 font-[Outfit]">Recent Badges</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {recentBadges.map((badge) => (
            <BadgeCard key={badge.name} {...badge} />
          ))}
        </div>
      </div>
    </div>
  );
}
