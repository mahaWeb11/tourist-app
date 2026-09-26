"use client";

import { useState } from "react";

import TourForm from "./TourForm";
import TourResult from "./TourResult";

import { GenerateTourInput, TourResponse } from "@/types/tour";
import { generateTour } from "@/services/api.service";

export default function TourPlanner() {
  const [tour, setTour] = useState<TourResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (input: GenerateTourInput) => {
    try {
      setLoading(true);
      setError("");
      setTour(null);

      const result = await generateTour(input);

      setTour(result);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Greška pri generisanju ture.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
      <div className="mb-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
          AI Travel Planner
        </p>

        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
          Plan your perfect tour
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-zinc-500 sm:text-base">
          Tell us your budget, available time and preferences. Our AI will
          create a personalized tour from available places.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[400px_1fr]">
        <TourForm onSubmit={handleGenerate} loading={loading} />

        <div>
          {error && (
            <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {loading && (
            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <div className="animate-pulse space-y-4">
                <div className="h-8 w-2/3 rounded bg-zinc-200" />
                <div className="h-4 w-full rounded bg-zinc-200" />
                <div className="h-4 w-5/6 rounded bg-zinc-200" />
                <div className="mt-8 h-24 rounded-2xl bg-zinc-200" />
                <div className="h-24 rounded-2xl bg-zinc-200" />
              </div>
            </div>
          )}

          {!loading && tour && <TourResult tour={tour} />}

          {!loading && !tour && !error && (
            <div className="flex min-h-[400px] items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-white/50 p-8 text-center">
              <div>
                <div className="text-5xl">🗺️</div>

                <h2 className="mt-4 text-xl font-bold">
                  Your tour will appear here
                </h2>

                <p className="mt-2 max-w-sm text-sm text-zinc-500">
                  Set your preferences and let AI create your personalized
                  itinerary.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
