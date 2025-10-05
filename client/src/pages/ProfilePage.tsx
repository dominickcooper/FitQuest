import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, Target, Flame, Award } from "lucide-react";
import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { User, Badge } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const [goalWeight, setGoalWeight] = useState("");
  const [unit, setUnit] = useState<"kg" | "lbs">("kg");
  const { toast } = useToast();

  const { data: userStats, isLoading: isLoadingStats } = useQuery<User & { weightLost: number, totalEntries: number }>({
    queryKey: ["/api/user/stats"],
  });

  const { data: badges = [] } = useQuery<(Badge & { unlocked: boolean, unlockedAt?: Date })[]>({
    queryKey: ["/api/badges"],
  });

  useEffect(() => {
    if (userStats) {
      setGoalWeight(userStats.goalWeight?.toString() || "");
      setUnit(userStats.weightUnit as "kg" | "lbs");
    }
  }, [userStats]);

  const updateGoalMutation = useMutation({
    mutationFn: async (data: { goalWeight: string, unit: string }) => {
      await apiRequest("PATCH", "/api/user/goal", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user/stats"] });
      toast({
        title: "Settings Saved! ✅",
        description: "Your goal has been updated",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSave = () => {
    updateGoalMutation.mutate({ goalWeight, unit });
  };

  const totalBadges = badges.length;
  const unlockedBadges = badges.filter(b => b.unlocked).length;

  if (isLoadingStats) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-6 space-y-6">
        <h1 className="text-3xl font-bold text-foreground font-[Outfit]">Profile</h1>
        <Card className="p-6">
          <Skeleton className="h-24 w-full" />
        </Card>
        <div className="grid md:grid-cols-4 gap-4">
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
      <h1 className="text-3xl font-bold text-foreground font-[Outfit]">Profile</h1>

      <Card className="p-6">
        <div className="flex items-center gap-6">
          <Avatar className="h-24 w-24">
            <AvatarImage src="" />
            <AvatarFallback className="text-2xl bg-primary/20 text-primary">
              {userStats.username.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-foreground font-[Outfit]">{userStats.username}</h2>
            <p className="text-muted-foreground">Level {userStats.level} • {userStats.points.toLocaleString()} points</p>
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-4 gap-4">
        <Card className="p-4 text-center">
          <Trophy className="h-8 w-8 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground tabular-nums">{userStats.level}</p>
          <p className="text-sm text-muted-foreground">Level</p>
        </Card>
        <Card className="p-4 text-center">
          <Flame className="h-8 w-8 text-warning mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground tabular-nums">{userStats.currentStreak}</p>
          <p className="text-sm text-muted-foreground">Current Streak</p>
        </Card>
        <Card className="p-4 text-center">
          <Target className="h-8 w-8 text-success mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground tabular-nums">{userStats.weightLost}{userStats.weightUnit}</p>
          <p className="text-sm text-muted-foreground">Weight Lost</p>
        </Card>
        <Card className="p-4 text-center">
          <Award className="h-8 w-8 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground tabular-nums">{unlockedBadges}/{totalBadges}</p>
          <p className="text-sm text-muted-foreground">Badges</p>
        </Card>
      </div>

      <Card className="p-6 space-y-6">
        <h2 className="text-xl font-semibold text-foreground font-[Outfit]">Goals & Settings</h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="goalWeight">Target Weight</Label>
            <Input
              id="goalWeight"
              type="number"
              value={goalWeight}
              onChange={(e) => setGoalWeight(e.target.value)}
              data-testid="input-goal-weight"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="unit">Units</Label>
            <Select value={unit} onValueChange={(v) => setUnit(v as "kg" | "lbs")}>
              <SelectTrigger id="unit" data-testid="select-unit">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="kg">Kilograms (kg)</SelectItem>
                <SelectItem value="lbs">Pounds (lbs)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button 
          className="w-full md:w-auto" 
          data-testid="button-save-settings"
          onClick={handleSave}
          disabled={updateGoalMutation.isPending}
        >
          {updateGoalMutation.isPending ? "Saving..." : "Save Settings"}
        </Button>
      </Card>
    </div>
  );
}
