import ProgressGraph from "../ProgressGraph";

export default function ProgressGraphExample() {
  const data = [
    { date: "Jan 1", weight: 85 },
    { date: "Jan 8", weight: 84 },
    { date: "Jan 15", weight: 83.5 },
    { date: "Jan 22", weight: 82.8 },
    { date: "Jan 29", weight: 82 },
    { date: "Feb 5", weight: 81.5 },
    { date: "Feb 12", weight: 81 },
  ];

  return <ProgressGraph data={data} goalWeight={75} unit="kg" />;
}
