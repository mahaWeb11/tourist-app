"use client";

import { useEffect, useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";

import { Place } from "@/types/place";
import { fetchPlaces } from "@/services/api.service";

export default function PopularPlaces() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlaces()
      .then((data) => setPlaces(data.slice(0, 6)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
            Worth discovering
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Popular places
          </h2>
        </div>

        <a
          href="/places"
          className="hidden items-center gap-1 text-sm font-semibold sm:flex"
        >
          Explore all
          <ArrowRight size={16} />
        </a>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="aspect-[4/3] animate-pulse rounded-3xl bg-zinc-200"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((place) => (
            <a
              key={place.id}
              href={`/places/${place.id}`}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={place.imageUrl}
                  alt={place.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                  {place.type}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold">{place.name}</h3>

                <div className="mt-2 flex items-center gap-1.5 text-sm text-zinc-500">
                  <MapPin size={15} />
                  {place.location.name}, {place.location.city?.name}
                </div>

                <p className="mt-3 line-clamp-2 text-sm leading-6 text-zinc-500">
                  {place.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
