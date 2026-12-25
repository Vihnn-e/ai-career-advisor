"use client";

import { useRef, useState } from "react";
import type { CareerPath } from "@/types/advice";
import CareerCard from "./CareerCard";

export default function CareerCarousel({ paths }: { paths: CareerPath[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  const handleScroll = () => {
    const el = track.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <section aria-label="Career paths">
      <div
        ref={track}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
      >
        {paths.map((path) => (
          <div
            key={path.title}
           className="max-h-[75vh] min-w-full snap-center overflow-y-auto"
          >
            <CareerCard path={path} />
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          className="rounded-lg border border-gray-300 px-4 py-2 disabled:opacity-40"
        >
          ← Back
        </button>

        <div className="flex gap-2" aria-hidden="true">
          {paths.map((path, i) => (
            <span
              key={path.title}
              className={`h-2 w-2 rounded-full ${
                i === index ? "bg-indigo-600" : "bg-gray-300"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(index + 1)}
          disabled={index === paths.length - 1}
          className="rounded-lg border border-gray-300 px-4 py-2 disabled:opacity-40"
        >
          Next →
        </button>
      </div>
      <p className="mt-2 text-center text-sm text-gray-500">
        {index + 1} of {paths.length}. Swipe or use the buttons.
      </p>
    </section>
  );
}