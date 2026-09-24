"use client";

import { Menu, MapPinned, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute left-0 top-0 z-50 w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a
          href="/"
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-white"
        >
          <MapPinned size={22} />
          VISIT.BA
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-white md:flex">
          <a href="/" className="transition hover:opacity-70">
            Home
          </a>

          <a href="/places" className="transition hover:opacity-70">
            Explore
          </a>

          <a href="/cities" className="transition hover:opacity-70">
            Cities
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-full bg-white/15 p-2 text-white backdrop-blur-md md:hidden"
          aria-label="Open menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="mx-4 rounded-2xl bg-white p-5 shadow-xl md:hidden">
          <nav className="flex flex-col gap-4 text-sm font-medium">
            <a href="/">Home</a>
            <a href="/places">Explore</a>
            <a href="/cities">Cities</a>
          </nav>
        </div>
      )}
    </header>
  );
}
