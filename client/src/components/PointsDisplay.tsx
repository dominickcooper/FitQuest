import { Coins } from "lucide-react";
import { motion } from "framer-motion";

interface PointsDisplayProps {
  points: number;
}

export default function PointsDisplay({ points }: PointsDisplayProps) {
  return (
    <motion.div
      className="flex items-center gap-2 px-3 py-1.5 bg-warning/10 border border-warning/20 rounded-lg"
      data-testid="display-points"
      whileHover={{ scale: 1.05 }}
    >
      <Coins className="h-5 w-5 text-warning" />
      <span className="font-semibold text-foreground tabular-nums">
        {points.toLocaleString()}
      </span>
    </motion.div>
  );
}
