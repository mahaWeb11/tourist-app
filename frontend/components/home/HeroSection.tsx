import { ArrowRight, Search } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-180 overflow-hidden sm:min-h-[760px]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1544329095-a7c19df83018?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        }}
      />

      <div className="absolute inset-0 bg-black/45" />

      <div className="relative mx-auto flex min-h-180 max-w-7xl items-center px-5 pt-20 sm:min-h-190 sm:px-8">
        <div className="max-w-3xl text-white">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-white/75">
            Explore Bosnia & Herzegovina
          </p>

          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-8xl">
            Discover Bosnia
            <span className="block text-white/70">differently.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
            Find beautiful places, local experiences and hidden gems worth
            discovering.
          </p>

          <div className="mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-2xl bg-white px-5 py-4 text-zinc-500 shadow-xl">
              <Search size={21} />

              <input
                type="text"
                placeholder="Search places..."
                className="w-full bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-400"
              />
            </div>

            <a
              href="/places"
              className="flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-zinc-800"
            >
              Explore places
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-[#faf9f6] to-transparent" />
    </section>
  );
}
