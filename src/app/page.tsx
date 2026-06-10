"use client";

import { useState, useEffect } from "react";
import DayChart from "./DayChart";
import ChargingWindow from "./ChargingWindow";
import ChartSkeleton from "./ChartSkeleton";

export default function Home() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/energy-mix`)
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">
        Miks energetyczny Wielkiej Brytanii
      </h1>
      {error && <p className="text-red-600">Błąd: {error}</p>}
      {!data && !error && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[0, 1, 2].map((i) => (
            <ChartSkeleton key={i} />
          ))}
        </div>
      )}

      {data && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.days.map((day: any) => (
            <DayChart
              key={day.date}
              date={day.date}
              mix={day.mix}
              cleanPercentage={day.cleanPercentage}
            />
          ))}
        </div>
      )}
      <ChargingWindow />
    </main>
  );
}
