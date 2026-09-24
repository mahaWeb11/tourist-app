"use client";

import { useEffect, useState } from "react";

import { City } from "@/types/city";
import { fetchCities } from "@/services/api.service";

import { ArrowRight } from "lucide-react";
import { log } from "console";

const cityImages: Record<string, string> = {
  Sarajevo:
    "https://images.unsplash.com/photo-1564429238817-393bd4286b2a?auto=format&fit=crop&w=900&q=80",

  Mostar:
    "https://images.unsplash.com/photo-1563862872-9c4c3e6e3f24?auto=format&fit=crop&w=900&q=80",

  Travnik:
    "https://images.unsplash.com/photo-1585123388868-1be5f6c6f7a7?auto=format&fit=crop&w=900&q=80",
};

export default function CitiesSection() {
  const [cities, setCities] = useState<City[]>([]);

  useEffect(() => {
    const loadCities = async () => {
      try {
        const data = await fetchCities();

        setCities(data);
      } catch (error) {
        console.log(error);
      }
    };

    loadCities();
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
            Start exploring
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Explore cities
          </h2>
        </div>

        <a
          href="/cities"
          className="hidden items-center gap-1 text-sm font-semibold sm:flex"
        >
          View all
          <ArrowRight size={16} />
        </a>
      </div>

      <div className="flex snap-x gap-4 overflow-x-auto pb-4 scrollbar-none">
        {cities.map((city) => (
          <a
            key={city.id}
            href={`/places?cityId=${city.id}`}
            className="group relative min-w-[260px] snap-start overflow-hidden rounded-3xl sm:min-w-[300px]"
          >
            <div className="aspect-[4/5]">
              <img
                src={cityImages[city.name]}
                alt={city.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h3 className="text-2xl font-bold">{city.name}</h3>
              <p className="mt-1 text-sm text-white/70">Discover places →</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
