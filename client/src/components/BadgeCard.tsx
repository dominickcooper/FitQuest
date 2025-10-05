import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";

interface BadgeCardProps {
  icon: LucideIcon;
  name: string;
  description: string;
  unlocked: boolean;
  progress?: number;
  maxProgress?: number;
}

export default function BadgeCard({
  icon: Icon,
  name,
  description,
  unlocked,
  progress,
  maxProgress,
}: BadgeCardProps) {
  const progressPercent =
    progress !== undefined && maxProgress ? (progress / maxProgress) * 100 : 0;

  return (
    <motion.div
      whileHover={{ scale: unlocked ? 1.05 : 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Card
        className={`p-4 text-center ${!unlocked ? "opacity-60" : ""}`}
        data-testid={`badge-${name.toLowerCase().replace(/\s/g, '-')}`}
      >
        <div
          className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-3 ${
            unlocked
              ? "bg-primary/20 ring-2 ring-primary/50"
              : "bg-muted"
          }`}
        >
          <Icon
            className={`h-8 w-8 ${
              unlocked ? "text-primary" : "text-muted-foreground"
            }`}
          />
        </div>
        <h4 className="font-semibold text-foreground text-sm font-[Outfit]">
          {name}
        </h4>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
        {!unlocked && progress !== undefined && maxProgress && (
          <div className="mt-3 space-y-1">
            <Progress value={progressPercent} className="h-1.5" />
            <p className="text-xs text-muted-foreground tabular-nums">
              {progress} / {maxProgress}
            </p>
          </div>
        )}
      </Card>
    </motion.div>
  );
}
