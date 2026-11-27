import type { CSSProperties } from 'react';
import { ArrowUpRight, Copy } from 'lucide-react';
import { COPY, GAMES, type Locale } from '../data/profile';

interface ActGamesProps {
  locale: Locale;
  onCopy: (text: string, label: string) => void;
}

export function ActGames({ locale, onCopy }: ActGamesProps) {
  const { games } = COPY;

  return (
    <section
      id="ch-games"
      className="chapter-section relative z-20 mx-auto max-w-7xl px-5 sm:px-10 lg:px-16"
    >
      <div className="border-t pt-12" style={{ borderColor: 'var(--line)' }}>
        <h2 className="reveal-item font-display text-section font-medium">
          {games.heading[locale]}
        </h2>

        {/* Asymmetric Full-Bleed Official Game Art Grid (Top 2 wide + Bottom 3 balanced) */}
        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {GAMES.map((game, idx) => {
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            const heightClass = idx < 2 ? 'h-64 sm:h-72' : 'h-60 sm:h-64';

            return (
              <article
                key={game.id}
                className={`reveal-item media-tile group relative overflow-hidden rounded-2xl border ${spanClass} ${heightClass}`}
                style={{
                  '--stagger': `${idx * 70}ms`,
                  borderColor: 'var(--line)',
                  backgroundColor: '#0c1018',
                } as CSSProperties}
              >
                <img
                  src={game.image}
                  alt={game.name[locale]}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: game.objectPosition ?? 'center' }}
                />

                {/* High-contrast photographic gradient scrim */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(10,13,19,0.16) 0%, rgba(10,13,19,0.42) 48%, rgba(10,13,19,0.92) 100%)',
                  }}
                />

                {/* Top-right portal link */}
                <a
                  href={game.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${game.name[locale]} — ${games.portalBtn[locale]}`}
                  className="spring-btn absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-[#0a0d13]/80 px-3 py-1.5 text-xs font-medium text-[#f4f6fa] hover:bg-[#0a0d13]"
                >
                  <span>{games.portalBtn[locale]}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                {/* Bottom info overlay */}
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#ffffff]">
                      {game.name[locale]}
                    </h3>
                    <div className="font-mono-tech mt-1 text-xs text-[#dce4f2]">
                      {game.accountText[locale]}
                      {game.copyNote ? ` · ${game.copyNote[locale]}` : ''}
                    </div>
                  </div>

                  {game.copyValue && (
                    <button
                      type="button"
                      onClick={() => onCopy(game.copyValue!, game.name[locale])}
                      className="spring-btn inline-flex items-center gap-1.5 rounded-full bg-[#ffffff] px-3.5 py-1.5 text-xs font-semibold text-[#0e1117]"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>{games.copyBtn[locale]}</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
