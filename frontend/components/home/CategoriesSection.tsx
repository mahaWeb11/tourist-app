import { Coffee, Landmark, Palette, Utensils } from "lucide-react";

const categories = [
  {
    title: "Food",
    description: "Local dishes & restaurants",
    icon: Utensils,
  },
  {
    title: "Coffee",
    description: "Cafes & hidden spots",
    icon: Coffee,
  },
  {
    title: "Culture",
    description: "History & heritage",
    icon: Landmark,
  },
  {
    title: "Art",
    description: "Creative places & events",
    icon: Palette,
  },
];

export default function CategoriesSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
      <div className="rounded-[2rem] bg-zinc-900 p-6 text-white sm:p-10">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/50">
            Find your vibe
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Explore by category
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <a
                key={category.title}
                href="/places"
                className="group rounded-2xl bg-white/10 p-5 transition hover:bg-white/15"
              >
                <Icon size={26} />

                <h3 className="mt-8 font-semibold">{category.title}</h3>

                <p className="mt-1 text-sm leading-5 text-white/50">
                  {category.description}
                </p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
