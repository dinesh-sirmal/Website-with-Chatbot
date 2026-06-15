import Link from 'next/link';
import DestinationCard from '@/components/DestinationCard';
import { destinations } from '@/data/destinations';

const steps = [
  {
    number: '01',
    title: 'Pick a route',
    body: 'Browse destinations by region and pace — mountains, coast, city, forest, or desert. Each one lists how many days it tends to need.',
  },
  {
    number: '02',
    title: 'Build the itinerary',
    body: 'Lay out your trip day by day. Add activities, reorder them, and see the shape of your trip before you book anything.',
  },
  {
    number: '03',
    title: 'Pack and go',
    body: 'Export or print your plan, double-check the essentials, and head out. Adjust on the road — the plan is a guide, not a contract.',
  },
];

const featured = destinations.slice(0, 3);

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden bg-navy text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <p className="font-display text-sm uppercase tracking-[0.3em] text-gold">
              Trip planning, on paper
            </p>
            <h1 className="mt-4 font-display text-4xl uppercase leading-tight tracking-wide sm:text-5xl">
              Turn &ldquo;we should travel&rdquo; into a route
            </h1>
            <p className="mt-5 max-w-md text-paper/75">
              Waypoint is a small planning tool: pick a destination, sketch
              out your days, and leave with an itinerary you can actually
              follow — or ignore, on purpose.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/plan"
                className="rounded-card bg-brick px-6 py-3 font-display text-sm uppercase tracking-wider transition-transform hover:-translate-y-0.5"
              >
                Start planning
              </Link>
              <Link
                href="/destinations"
                className="rounded-card border-2 border-paper/30 px-6 py-3 font-display text-sm uppercase tracking-wider transition-colors hover:border-paper"
              >
                Browse destinations
              </Link>
            </div>
          </div>

          {/* Route map illustration */}
          <div className="relative">
            <svg
              viewBox="0 0 420 320"
              className="h-auto w-full"
              role="img"
              aria-label="Stylized route map connecting five destination markers"
            >
              <rect
                x="1"
                y="1"
                width="418"
                height="318"
                rx="12"
                fill="none"
                stroke="#F7F1E4"
                strokeOpacity="0.12"
              />
              {/* grid lines */}
              {[60, 120, 180, 240, 300].map((x) => (
                <line
                  key={`v${x}`}
                  x1={x}
                  y1="0"
                  x2={x}
                  y2="320"
                  stroke="#F7F1E4"
                  strokeOpacity="0.06"
                />
              ))}
              {[60, 120, 180, 240].map((y) => (
                <line
                  key={`h${y}`}
                  x1="0"
                  y1={y}
                  x2="420"
                  y2={y}
                  stroke="#F7F1E4"
                  strokeOpacity="0.06"
                />
              ))}

              {/* route path */}
              <path
                d="M55,250 L150,90 L230,200 L300,60 L370,140"
                fill="none"
                stroke="#E0A951"
                strokeWidth="2.5"
                className="route-line"
              />

              {/* markers */}
              {[
                { x: 55, y: 250, label: '01' },
                { x: 150, y: 90, label: '02' },
                { x: 230, y: 200, label: '03' },
                { x: 300, y: 60, label: '04' },
                { x: 370, y: 140, label: '05' },
              ].map((p) => (
                <g key={p.label}>
                  <circle cx={p.x} cy={p.y} r="9" fill="#C1502E" />
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="9"
                    fill="none"
                    stroke="#F7F1E4"
                    strokeWidth="2"
                  />
                  <text
                    x={p.x}
                    y={p.y - 16}
                    textAnchor="middle"
                    fill="#F7F1E4"
                    fontSize="12"
                    fontFamily="Oswald, sans-serif"
                    letterSpacing="2"
                  >
                    {p.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <h2 className="font-display text-3xl uppercase tracking-wide text-navy">
          How a trip takes shape
        </h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number}>
              <span className="font-display text-5xl text-gold">
                {step.number}
              </span>
              <h3 className="mt-3 font-display text-xl uppercase tracking-wide text-navy">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured destinations */}
      <section className="bg-ink/[0.03] px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl uppercase tracking-wide text-navy">
              A few places to start
            </h2>
            <Link
              href="/destinations"
              className="font-display text-sm uppercase tracking-wider text-brick hover:underline"
            >
              See all destinations →
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {featured.map((destination) => (
              <DestinationCard key={destination.slug} destination={destination} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="bg-brick px-6 py-16 text-paper">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="font-display text-3xl uppercase tracking-wide">
            Ready to lay out your trip?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-paper/85">
            The planner takes a few minutes and saves you from the
            night-before scramble.
          </p>
          <Link
            href="/plan"
            className="mt-6 inline-block rounded-card bg-navy px-6 py-3 font-display text-sm uppercase tracking-wider transition-transform hover:-translate-y-0.5"
          >
            Open the trip planner
          </Link>
        </div>
      </section>
    </>
  );
}
