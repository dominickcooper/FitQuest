import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, Target, Flame, Award } from "lucide-react";
import { useState } from "react";

export default function ProfilePage() {
  const [goalWeight, setGoalWeight] = useState("75");
  const [unit, setUnit] = useState<"kg" | "lbs">("kg");

  //todo: remove mock functionality
  const stats = {
    totalPoints: 2450,
    level: 8,
    daysActive: 45,
    totalBadges: 10,
    unlockedBadges: 4,
    currentStreak: 14,
    longestStreak: 21,
    totalWeightLost: 4,
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 space-y-6">
      <h1 className="text-3xl font-bold text-foreground font-[Outfit]">Profile</h1>

      <Card className="p-6">
        <div className="flex items-center gap-6">
          <Avatar className="h-24 w-24">
            <AvatarImage src="" />
            <AvatarFallback className="text-2xl bg-primary/20 text-primary">JD</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-foreground font-[Outfit]">John Doe</h2>
            <p className="text-muted-foreground">Level {stats.level} • {stats.totalPoints.toLocaleString()} points</p>
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-4 gap-4">
        <Card className="p-4 text-center">
          <Trophy className="h-8 w-8 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground tabular-nums">{stats.level}</p>
          <p className="text-sm text-muted-foreground">Level</p>
        </Card>
        <Card className="p-4 text-center">
          <Flame className="h-8 w-8 text-warning mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground tabular-nums">{stats.currentStreak}</p>
          <p className="text-sm text-muted-foreground">Current Streak</p>
        </Card>
        <Card className="p-4 text-center">
          <Target className="h-8 w-8 text-success mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground tabular-nums">{stats.totalWeightLost}kg</p>
          <p className="text-sm text-muted-foreground">Weight Lost</p>
        </Card>
        <Card className="p-4 text-center">
          <Award className="h-8 w-8 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground tabular-nums">{stats.unlockedBadges}/{stats.totalBadges}</p>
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

        <Button className="w-full md:w-auto" data-testid="button-save-settings">
          Save Settings
        </Button>
      </Card>
    </div>
  );
}
