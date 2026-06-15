import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink/10 bg-navy text-paper">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-xl uppercase tracking-widest">
              Waypoint
            </p>
            <p className="mt-3 max-w-xs text-sm text-paper/70">
              A practice site for trying out hosting, deployment, and — soon
              — a chatbot. Every trip, destination, and review here is a
              placeholder.
            </p>
          </div>

          <div>
            <p className="font-display text-sm uppercase tracking-wider text-gold">
              Explore
            </p>
            <ul className="mt-3 space-y-2 text-sm text-paper/80">
              <li>
                <Link href="/destinations" className="hover:text-paper">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/plan" className="hover:text-paper">
                  Plan a trip
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-paper">
                  About Waypoint
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-sm uppercase tracking-wider text-gold">
              Get in touch
            </p>
            <ul className="mt-3 space-y-2 text-sm text-paper/80">
              <li>
                <Link href="/contact" className="hover:text-paper">
                  Contact form
                </Link>
              </li>
              <li>hello@waypoint.example</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-paper/15 pt-6 text-xs text-paper/50">
          © {new Date().getFullYear()} Waypoint. Demo content for development
          purposes only.
        </div>
      </div>
    </footer>
  );
}
