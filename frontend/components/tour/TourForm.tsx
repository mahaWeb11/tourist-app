"use client";

import { useEffect, useState } from "react";
import { fetchCities } from "@/services/api.service";

import { City } from "@/types/city";
import { GenerateTourInput } from "@/types/tour";
import { Sparkles } from "lucide-react";

interface TourFormProps {
  onSubmit: (input: GenerateTourInput) => void;
  loading: boolean;
}

export default function TourForm({ onSubmit, loading }: TourFormProps) {
  const [budget, setBudget] = useState(50);
  const [availableHours, setAvailableHours] = useState(4);
  const [cityId, setCityId] = useState<number | undefined>();
  const [isIndoor, setIsIndoor] = useState(false);
  const [isAccessible, setIsAccessible] = useState(false);

  const [cities, setCities] = useState<City[]>([]);

  useEffect(() => {
    const loadCities = async () => {
      try {
        const cities = await fetchCities();
        setCities(cities);
      } catch (error) {
        setCities([]);
      }
    };

    loadCities();
  }, []);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    onSubmit({
      budget,
      availableHours,
      isIndoor,
      isAccessible,
      cityId, // ✅ ISPRAVLJENO: Sada šaljemo cityId backendu
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-7">
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-900 text-white">
          <Sparkles size={20} />
        </div>

        <h2 className="text-2xl font-bold">Tell us what you want</h2>

        <p className="mt-1 text-sm text-zinc-500">
          We will build your itinerary.
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-semibold">City</label>

          <select
            value={cityId ?? ""}
            onChange={(e) =>
              setCityId(e.target.value ? Number(e.target.value) : undefined)
            }
            className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none focus:border-zinc-500"
          >
            <option value="">Choose a city</option>

            {cities.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="mb-2 flex justify-between">
            <label className="text-sm font-semibold">Budget</label>

            <span className="text-sm font-bold">{budget} KM</span>
          </div>

          <input
            type="range"
            min="0"
            max="300"
            step="5"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div>
          <div className="mb-2 flex justify-between">
            <label className="text-sm font-semibold">Available time</label>

            <span className="text-sm font-bold">{availableHours}h</span>
          </div>

          <input
            type="range"
            min="1"
            max="12"
            value={availableHours}
            onChange={(e) => setAvailableHours(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-zinc-200 p-4">
          <div>
            <p className="text-sm font-semibold">Indoor places only</p>

            <p className="mt-1 text-xs text-zinc-500">
              Useful when the weather is bad
            </p>
          </div>

          <input
            type="checkbox"
            checked={isIndoor}
            onChange={(e) => setIsIndoor(e.target.checked)}
            className="h-5 w-5"
          />
        </label>

        <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-zinc-200 p-4">
          <div>
            <p className="text-sm font-semibold">Wheelchair accessible</p>

            <p className="mt-1 text-xs text-zinc-500">
              Show accessible locations
            </p>
          </div>

          <input
            type="checkbox"
            checked={isAccessible}
            onChange={(e) => setIsAccessible(e.target.checked)}
            className="h-5 w-5"
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-5 py-4 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Sparkles size={18} />

          {loading ? "Creating your tour..." : "Generate my tour"}
        </button>
      </div>
    </form>
  );
}
