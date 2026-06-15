const values = [
  {
    title: 'Plans, not itineraries-by-committee',
    body: 'We keep the planner simple on purpose — a shape for your days, not a packed schedule that falls apart the moment a bus is late.',
  },
  {
    title: 'Built for editing',
    body: 'Trips change. Every part of a Waypoint plan is meant to be rearranged, deleted, or left half-finished without guilt.',
  },
  {
    title: 'Local-first information',
    body: 'Destination notes focus on pace and practicalities — how many days, what to pack — rather than a list of landmarks you could find anywhere.',
  },
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16 md:py-24">
      <p className="font-display text-sm uppercase tracking-[0.3em] text-brick">
        About
      </p>
      <h1 className="mt-3 font-display text-4xl uppercase tracking-wide text-navy">
        A small tool for an old problem
      </h1>
      <p className="mt-5 max-w-2xl text-ink/75">
        Waypoint started as a single question: why does planning a trip
        always feel like either too much spreadsheet or too little plan?
        This site is a demo build — every destination, review, and figure on
        it is placeholder content — but the planning tool on the{' '}
        <span className="font-medium text-navy">Plan a trip</span> page
        actually works.
      </p>

      <div className="mt-12 space-y-8">
        {values.map((value) => (
          <div key={value.title} className="border-l-4 border-gold pl-6">
            <h2 className="font-display text-xl uppercase tracking-wide text-navy">
              {value.title}
            </h2>
            <p className="mt-2 text-ink/75">{value.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-card bg-navy p-6 text-paper">
        <h2 className="font-display text-lg uppercase tracking-wide text-gold">
          What's next
        </h2>
        <p className="mt-2 text-paper/80">
          This build is a starting point for hosting practice. Once it's live,
          the plan is to add a chat assistant that can answer questions about
          destinations and help fill in the itinerary — likely living as a
          small widget in the corner of every page.
        </p>
      </div>
    </section>
  );
}
