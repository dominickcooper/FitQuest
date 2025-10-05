import GoalProjection from "../GoalProjection";

export default function GoalProjectionExample() {
  return (
    <GoalProjection
      currentWeight={81}
      goalWeight={75}
      avgWeeklyLoss={0.5}
      unit="kg"
    />
  );
}
