import { Flame } from "lucide-react";
import { motion } from "framer-motion";

interface StreakDisplayProps {
  days: number;
}

export default function StreakDisplay({ days }: StreakDisplayProps) {
  return (
    <motion.div
      className="flex items-center gap-2"
      data-testid="display-streak"
      whileHover={{ scale: 1.05 }}
    >
      <motion.div
        animate={{
          rotate: [0, -5, 5, -5, 0],
        }}
        transition={{
          duration: 0.5,
          repeat: Infinity,
          repeatDelay: 2,
        }}
      >
        <Flame className="h-6 w-6 text-warning fill-warning" />
      </motion.div>
      <div className="flex flex-col">
        <span className="text-2xl font-bold text-foreground tabular-nums font-[Outfit]">
          {days}
        </span>
        <span className="text-xs text-muted-foreground">day streak</span>
      </div>
    </motion.div>
  );
}
