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

export default function TrackPage() {
  const [date, setDate] = useState<Date>(new Date());
  const [weight, setWeight] = useState("");
  const [bodyFat, setBodyFat] = useState("");
  const [steps, setSteps] = useState("");
  const [calories, setCalories] = useState("");
  const [activeMinutes, setActiveMinutes] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Tracking data submitted", { date, weight, bodyFat, steps, calories, activeMinutes });
    toast({
      title: "Entry Logged! 🎉",
      description: `+50 points earned for tracking your progress`,
    });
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

        <Button type="submit" size="lg" className="w-full" data-testid="button-submit-tracking">
          Log Entry & Earn Points
        </Button>
      </form>
    </div>
  );
}
