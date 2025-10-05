import MetricCard from "../MetricCard";
import { Footprints } from "lucide-react";

export default function MetricCardExample() {
  return <MetricCard icon={Footprints} label="Steps" value={8234} unit="steps" goal={10000} color="primary" />;
}
