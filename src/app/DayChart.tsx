"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
type Mix = Record<string, number>;

type Props = {
  date: string;
  mix: Mix;
  cleanPercentage: number;
};

const COLORS = [
  "#4ade80",
  "#a3a3a3",
  "#60a5fa",
  "#f59e0b",
  "#a78bfa",
  "#f87171",
  "#34d399",
  "#fbbf24",
  "#22d3ee",
];

export default function DayChart({ date, mix, cleanPercentage }: Props) {
  const data = Object.entries(mix)
    .map(([name, value]) => ({ name, value }))
    .filter((item) => item.value > 0);

  return (
    <div className="border rounded-lg p-4">
      <h2 className="font-semibold text-lg">{date}</h2>
      <p className="text-sm text-gray-600 mb-2">
        Czysta energia: {Math.round(cleanPercentage)}%
      </p>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            cx="50%"
            cy="50%"
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value: any) => `${Math.round(value)}%`} />
        </PieChart>
      </ResponsiveContainer>
      <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-sm">
        {data.map((entry, index) => (
          <li key={entry.name} className="flex items-center gap-2">
            <span
              className="inline-block w-3 h-3 rounded-sm shrink-0"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span className="truncate">
              {entry.name} — {Math.round(entry.value)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
