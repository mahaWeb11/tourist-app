import { Clock, MapPin, Wallet } from "lucide-react";

import { TourResponse } from "@/types/tour";

interface TourResultProps {
  tour: TourResponse;
}

export default function TourResult({ tour }: TourResultProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-zinc-900 p-6 text-white sm:p-8">
        <p className="text-sm font-medium text-white/50">
          Your AI-generated itinerary
        </p>

        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{tour.title}</h2>

        <p className="mt-4 max-w-2xl text-sm leading-6 text-white/70">
          {tour.summary}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-white/10 p-4">
            <Wallet size={18} />

            <p className="mt-3 text-xs text-white/50">Estimated cost</p>

            <p className="mt-1 font-bold">{tour.totalEstimatedCost} KM</p>
          </div>

          <div className="rounded-2xl bg-white/10 p-4">
            <Clock size={18} />

            <p className="mt-3 text-xs text-white/50">Duration</p>

            <p className="mt-1 font-bold">
              {Math.round(tour.totalDurationMinutes / 60)}h
            </p>
          </div>

          <div className="col-span-2 rounded-2xl bg-white/10 p-4 sm:col-span-1">
            <MapPin size={18} />

            <p className="mt-3 text-xs text-white/50">Places</p>

            <p className="mt-1 font-bold">{tour.itinerary.length}</p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
        <h3 className="text-xl font-bold">Your itinerary</h3>

        <div className="mt-6 space-y-4">
          {tour.itinerary.map((item, index) => (
            <div
              key={`${item.placeId}-${index}`}
              className="relative flex gap-4 rounded-2xl border border-zinc-100 p-4"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-sm font-bold text-white">
                {index + 1}
              </div>

              <div className="min-w-0">
                <p className="text-xs font-semibold text-zinc-400">
                  {item.suggestedTime}
                </p>

                <h4 className="mt-1 font-bold">{item.placeName}</h4>

                <p className="mt-2 text-sm leading-6 text-zinc-500">
                  {item.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
