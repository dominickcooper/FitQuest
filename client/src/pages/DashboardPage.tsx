import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PointsDisplay from "@/components/PointsDisplay";
import StreakDisplay from "@/components/StreakDisplay";
import LevelProgress from "@/components/LevelProgress";
import MetricCard from "@/components/MetricCard";
import ProgressGraph from "@/components/ProgressGraph";
import GoalProjection from "@/components/GoalProjection";
import Leaderboard from "@/components/Leaderboard";
import FriendsList from "@/components/FriendsList";
import BadgeCard from "@/components/BadgeCard";
import { Plus, Footprints, Flame as FlameIcon, Activity, TrendingDown, Award, Target, Zap } from "lucide-react";

export default function DashboardPage() {
  //todo: remove mock functionality
  const weightData = [
    { date: "Jan 1", weight: 85 },
    { date: "Jan 8", weight: 84 },
    { date: "Jan 15", weight: 83.5 },
    { date: "Jan 22", weight: 82.8 },
    { date: "Jan 29", weight: 82 },
    { date: "Feb 5", weight: 81.5 },
    { date: "Feb 12", weight: 81 },
  ];

  const recentBadges = [
    { icon: Award, name: "First Steps", description: "Log your first weight", unlocked: true },
    { icon: Target, name: "Consistent", description: "3-day streak", unlocked: true },
    { icon: Zap, name: "Active", description: "10k steps in a day", unlocked: false, progress: 8234, maxProgress: 10000 },
  ];

  const leaderboardEntries = [
    { rank: 1, name: "Mike Johnson", points: 5420, weightLost: 12 },
    { rank: 2, name: "Chris Evans", points: 4890, weightLost: 10 },
    { rank: 3, name: "John Doe", points: 2450, weightLost: 4 },
    { rank: 4, name: "Brad Cooper", points: 2100, weightLost: 3 },
    { rank: 5, name: "Ryan Stone", points: 1850, weightLost: 2.5 },
  ];

  const friends = [
    { id: 1, name: "Mike Johnson", streak: 21, level: 12 },
    { id: 2, name: "Chris Evans", streak: 14, level: 10 },
    { id: 3, name: "Brad Cooper", streak: 7, level: 6 },
  ];

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground font-[Outfit]">Dashboard</h1>
        <PointsDisplay points={2450} />
      </div>

      <Card className="p-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex-1 space-y-4 w-full">
            <LevelProgress level={8} currentXP={750} nextLevelXP={1000} />
            <StreakDisplay days={14} />
          </div>
          <Button size="lg" className="w-full md:w-auto" data-testid="button-log-weight">
            <Plus className="mr-2 h-5 w-5" />
            Log Weight
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard icon={Footprints} label="Steps" value={8234} unit="steps" goal={10000} color="primary" />
        <MetricCard icon={FlameIcon} label="Calories" value={420} unit="cal" goal={500} color="warning" />
        <MetricCard icon={Activity} label="Active Minutes" value={45} unit="min" goal={60} color="success" />
        <MetricCard icon={TrendingDown} label="Weight Lost" value={4} unit="kg" color="success" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <ProgressGraph data={weightData} goalWeight={75} unit="kg" />
        <GoalProjection currentWeight={81} goalWeight={75} avgWeeklyLoss={0.5} unit="kg" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Leaderboard entries={leaderboardEntries} currentUserId={3} />
        <FriendsList friends={friends} />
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
