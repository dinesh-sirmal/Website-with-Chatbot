'use client';

import { useState } from 'react';
import DestinationCard from '@/components/DestinationCard';
import { destinations } from '@/data/destinations';

const regions = ['All', 'Mountains', 'Beaches', 'Cities', 'Forests', 'Desert'];

export default function DestinationsPage() {
  const [region, setRegion] = useState('All');

  const filtered =
    region === 'All'
      ? destinations
      : destinations.filter((d) => d.region === region);

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <p className="font-display text-sm uppercase tracking-[0.3em] text-brick">
        Destinations
      </p>
      <h1 className="mt-3 font-display text-4xl uppercase tracking-wide text-navy">
        Pick a route
      </h1>
      <p className="mt-3 max-w-2xl text-ink/75">
        Six sample destinations, grouped by the kind of trip they're best
        for. Filter by region, then head to the planner to lay out your days.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        {regions.map((r) => (
          <button
            key={r}
            onClick={() => setRegion(r)}
            className={`rounded-full border-2 px-4 py-2 font-display text-sm uppercase tracking-wider transition-colors ${
              region === r
                ? 'border-brick bg-brick text-paper'
                : 'border-ink/15 text-ink/70 hover:border-brick hover:text-brick'
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {filtered.map((destination) => (
          <DestinationCard key={destination.slug} destination={destination} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-ink/60">
          No destinations in this region yet — try another filter.
        </p>
      )}
    </section>
  );
}
