import PostcardArt from './PostcardArt';

export default function DestinationCard({ destination }) {
  const { name, region, scene, days, blurb, tags } = destination;

  return (
    <article className="perforated overflow-hidden rounded-card bg-paper transition-transform hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-44 w-full overflow-hidden border-b-2 border-ink/10">
        <PostcardArt scene={scene} className="h-full w-full" />
        <span className="absolute right-3 top-3 -rotate-6 rounded border-2 border-paper bg-brick px-2 py-1 font-display text-xs uppercase tracking-wider text-paper shadow-sm">
          {region}
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-xl uppercase tracking-wide text-navy">
            {name}
          </h3>
          <span className="whitespace-nowrap font-display text-xs uppercase tracking-wider text-ink/50">
            {days}
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-ink/75">{blurb}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-ink/15 px-3 py-1 text-xs uppercase tracking-wide text-ink/60"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
