"use client";

import { useState } from "react";

type Result = {
  start: string;
  end: string;
  averageCleanPercentage: number;
};

export default function ChargingWindow() {
  const [hours, setHours] = useState(3);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/optimal-window?hours=${hours}`,
      );
      if (!res.ok) throw new Error("Błąd odpowiedzi serwera");
      const json = await res.json();
      setResult(json);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mt-8 border rounded-lg p-4">
      <h2 className="text-xl font-bold mb-4">Optymalne okno ładowania</h2>

      <div className="flex items-center gap-3 mb-4">
        <label htmlFor="hours">Czas ładowania (godziny):</label>
        <select
          id="hours"
          value={hours}
          onChange={(e) => setHours(Number(e.target.value))}
          className="border rounded px-2 py-1"
        >
          {[1, 2, 3, 4, 5, 6].map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-green-600 text-white rounded px-4 py-1 disabled:opacity-50"
        >
          {loading ? "Liczę..." : "Znajdź okno"}
        </button>
      </div>

      {error && <p className="text-red-600">Błąd: {error}</p>}

      {result && (
        <div className="p-3">
          <p>Początek: {new Date(result.start).toLocaleString("pl-PL")}</p>
          <p>Koniec: {new Date(result.end).toLocaleString("pl-PL")}</p>
          <p>
            Średnia czysta energia: {Math.round(result.averageCleanPercentage)}%
          </p>
        </div>
      )}
    </section>
  );
}
