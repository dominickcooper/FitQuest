import { Card } from "@/components/ui/card";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine } from "recharts";

interface ProgressDataPoint {
  date: string;
  weight: number;
}

interface ProgressGraphProps {
  data: ProgressDataPoint[];
  goalWeight: number;
  unit?: "kg" | "lbs";
}

export default function ProgressGraph({ data, goalWeight, unit = "kg" }: ProgressGraphProps) {
  const minWeight = Math.min(...data.map(d => d.weight), goalWeight) - 2;
  const maxWeight = Math.max(...data.map(d => d.weight)) + 2;

  return (
    <Card className="p-6" data-testid="chart-progress">
      <h3 className="text-lg font-semibold text-foreground mb-4 font-[Outfit]">
        Progress Graph
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <defs>
            <linearGradient id="progressGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="date"
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            domain={[minWeight, maxWeight]}
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}${unit}`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
            }}
            labelStyle={{ color: "hsl(var(--foreground))" }}
          />
          <ReferenceLine
            y={goalWeight}
            stroke="hsl(var(--success))"
            strokeDasharray="3 3"
            label={{
              value: `Goal: ${goalWeight}${unit}`,
              fill: "hsl(var(--success))",
              fontSize: 12,
              position: "right"
            }}
          />
          <Line
            type="monotone"
            dataKey="weight"
            stroke="hsl(var(--primary))"
            strokeWidth={3}
            dot={{ fill: "hsl(var(--primary))", r: 5 }}
            activeDot={{ r: 7 }}
            fill="url(#progressGradient)"
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
