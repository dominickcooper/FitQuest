import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Scale, Activity, Footprints, Flame, TrendingUp } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function TrackPage() {
  const [date, setDate] = useState<Date>(new Date());
  const [weight, setWeight] = useState("");
  const [bodyFat, setBodyFat] = useState("");
  const [steps, setSteps] = useState("");
  const [calories, setCalories] = useState("");
  const [activeMinutes, setActiveMinutes] = useState("");
  const { toast } = useToast();

  const weightMutation = useMutation({
    mutationFn: async (data: { weight: number; bodyFat?: number }) => {
      const res = await apiRequest("POST", "/api/weight", data);
      return await res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/weight"] });
      queryClient.invalidateQueries({ queryKey: ["/api/user/stats"] });
      toast({
        title: "Weight Logged! 🎉",
        description: `+${data.pointsEarned} points earned`,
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

  const fitnessMutation = useMutation({
    mutationFn: async (data: { steps?: number; caloriesBurned?: number; activeMinutes?: number }) => {
      const res = await apiRequest("POST", "/api/fitness", data);
      return await res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/user/stats"] });
      toast({
        title: "Fitness Metrics Logged! 🎉",
        description: `+${data.pointsEarned} points earned`,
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (weight) {
      await weightMutation.mutateAsync({
        weight: parseFloat(weight),
        bodyFat: bodyFat ? parseFloat(bodyFat) : undefined,
      });
    }

    if (steps || calories || activeMinutes) {
      await fitnessMutation.mutateAsync({
        steps: steps ? parseInt(steps) : undefined,
        caloriesBurned: calories ? parseInt(calories) : undefined,
        activeMinutes: activeMinutes ? parseInt(activeMinutes) : undefined,
      });
    }

    setWeight("");
    setBodyFat("");
    setSteps("");
    setCalories("");
    setActiveMinutes("");
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 space-y-6">
      <h1 className="text-3xl font-bold text-foreground font-[Outfit]">Track Progress</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="p-6 space-y-6">
          <div className="flex items-center gap-3">
            <Scale className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-semibold text-foreground font-[Outfit]">Body Metrics</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start" data-testid="button-date-picker">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {format(date, "PPP")}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={date} onSelect={(d) => d && setDate(d)} />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                step="0.1"
                placeholder="75.5"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                data-testid="input-weight"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bodyFat">Body Fat % (optional)</Label>
              <Input
                id="bodyFat"
                type="number"
                step="0.1"
                placeholder="20.5"
                value={bodyFat}
                onChange={(e) => setBodyFat(e.target.value)}
                data-testid="input-bodyfat"
              />
            </div>
          </div>
        </Card>

        <Card className="p-6 space-y-6">
          <div className="flex items-center gap-3">
            <Activity className="h-6 w-6 text-success" />
            <h2 className="text-xl font-semibold text-foreground font-[Outfit]">Fitness Metrics</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="steps" className="flex items-center gap-2">
                <Footprints className="h-4 w-4" />
                Steps
              </Label>
              <Input
                id="steps"
                type="number"
                placeholder="10000"
                value={steps}
                onChange={(e) => setSteps(e.target.value)}
                data-testid="input-steps"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="calories" className="flex items-center gap-2">
                <Flame className="h-4 w-4" />
                Calories Burned
              </Label>
              <Input
                id="calories"
                type="number"
                placeholder="500"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                data-testid="input-calories"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="activeMinutes" className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Active Minutes
              </Label>
              <Input
                id="activeMinutes"
                type="number"
                placeholder="60"
                value={activeMinutes}
                onChange={(e) => setActiveMinutes(e.target.value)}
                data-testid="input-active-minutes"
              />
            </div>
          </div>
        </Card>

        <Button 
          type="submit" 
          size="lg" 
          className="w-full" 
          data-testid="button-submit-tracking"
          disabled={weightMutation.isPending || fitnessMutation.isPending}
        >
          {weightMutation.isPending || fitnessMutation.isPending ? "Logging..." : "Log Entry & Earn Points"}
        </Button>
      </form>
    </div>
  );
}
