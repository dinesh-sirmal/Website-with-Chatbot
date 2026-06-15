'use client';

import { useRef, useState } from 'react';
import { destinations } from '@/data/destinations';

let idCounter = 0;
function nextId() {
  idCounter += 1;
  return idCounter;
}

function emptyDay() {
  return {
    id: nextId(),
    activities: [{ id: nextId(), text: '' }],
  };
}

export default function PlanPage() {
  const [tripName, setTripName] = useState('');
  const [destinationSlug, setDestinationSlug] = useState(destinations[0].slug);
  const [days, setDays] = useState([emptyDay()]);
  const printRef = useRef(null);

  const addDay = () => setDays((prev) => [...prev, emptyDay()]);

  const removeDay = (dayId) =>
    setDays((prev) => prev.filter((d) => d.id !== dayId));

  const addActivity = (dayId) =>
    setDays((prev) =>
      prev.map((d) =>
        d.id === dayId
          ? { ...d, activities: [...d.activities, { id: nextId(), text: '' }] }
          : d
      )
    );

  const removeActivity = (dayId, activityId) =>
    setDays((prev) =>
      prev.map((d) =>
        d.id === dayId
          ? { ...d, activities: d.activities.filter((a) => a.id !== activityId) }
          : d
      )
    );

  const updateActivity = (dayId, activityId, text) =>
    setDays((prev) =>
      prev.map((d) =>
        d.id === dayId
          ? {
              ...d,
              activities: d.activities.map((a) =>
                a.id === activityId ? { ...a, text } : a
              ),
            }
          : d
      )
    );

  const handlePrint = () => window.print();

  return (
    <section className="mx-auto max-w-4xl px-6 py-16 md:py-24">
      <p className="font-display text-sm uppercase tracking-[0.3em] text-brick">
        Trip planner
      </p>
      <h1 className="mt-3 font-display text-4xl uppercase tracking-wide text-navy">
        Lay out your days
      </h1>
      <p className="mt-3 max-w-2xl text-ink/75">
        Nothing here is saved — this is a working demo. Fill it in, print it,
        and treat it as a sketch for your real trip.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="font-display text-sm uppercase tracking-wider text-ink/60">
            Trip name
          </span>
          <input
            type="text"
            value={tripName}
            onChange={(e) => setTripName(e.target.value)}
            placeholder="e.g. June coast trip"
            className="mt-2 w-full rounded-card border-2 border-ink/15 bg-paper px-4 py-2 text-ink focus:border-brick focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="font-display text-sm uppercase tracking-wider text-ink/60">
            Destination
          </span>
          <select
            value={destinationSlug}
            onChange={(e) => setDestinationSlug(e.target.value)}
            className="mt-2 w-full rounded-card border-2 border-ink/15 bg-paper px-4 py-2 text-ink focus:border-brick focus:outline-none"
          >
            {destinations.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name} — {d.region}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div ref={printRef} className="mt-10 space-y-6">
        {days.map((day, index) => (
          <div key={day.id} className="perforated rounded-card bg-paper p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg uppercase tracking-wide text-navy">
                Day {index + 1}
              </h2>
              {days.length > 1 && (
                <button
                  onClick={() => removeDay(day.id)}
                  className="font-display text-xs uppercase tracking-wider text-ink/40 hover:text-brick"
                >
                  Remove day
                </button>
              )}
            </div>

            <ul className="mt-4 space-y-3">
              {day.activities.map((activity) => (
                <li key={activity.id} className="flex items-center gap-3">
                  <span className="h-2 w-2 flex-none rounded-full bg-gold" />
                  <input
                    type="text"
                    value={activity.text}
                    onChange={(e) =>
                      updateActivity(day.id, activity.id, e.target.value)
                    }
                    placeholder="e.g. Walk the harbor market"
                    className="w-full border-b-2 border-ink/10 bg-transparent py-1 text-sm text-ink focus:border-brick focus:outline-none"
                  />
                  {day.activities.length > 1 && (
                    <button
                      onClick={() => removeActivity(day.id, activity.id)}
                      aria-label="Remove activity"
                      className="flex-none text-ink/30 hover:text-brick"
                    >
                      ✕
                    </button>
                  )}
                </li>
              ))}
            </ul>

            <button
              onClick={() => addActivity(day.id)}
              className="mt-4 font-display text-xs uppercase tracking-wider text-brick hover:underline"
            >
              + Add activity
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        <button
          onClick={addDay}
          className="rounded-card border-2 border-navy px-6 py-3 font-display text-sm uppercase tracking-wider text-navy transition-colors hover:bg-navy hover:text-paper"
        >
          + Add another day
        </button>
        <button
          onClick={handlePrint}
          className="rounded-card bg-brick px-6 py-3 font-display text-sm uppercase tracking-wider text-paper transition-transform hover:-translate-y-0.5"
        >
          Print itinerary
        </button>
      </div>
    </section>
  );
}
