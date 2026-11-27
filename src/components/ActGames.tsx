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

        {/* Native-Ratio 12-Column Asymmetric Gallery (eliminates edge subject cropping) */}
        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {GAMES.map((game, idx) => (
            <article
              key={game.id}
              className={`reveal-item media-tile group relative overflow-hidden rounded-2xl border ${game.gridSpanClass} ${game.aspectClass}`}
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
                className={`h-full w-full object-cover ${game.imgClassName ?? ''}`}
                style={{ objectPosition: game.objectPosition }}
              />

              {/* Bottom legibility scrim (localized to bottom 45% so upper artwork stays vivid) */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(10,13,19,0.08) 0%, rgba(10,13,19,0.22) 52%, rgba(10,13,19,0.92) 100%)',
                }}
              />

              {/* Bottom info + action bar (leaves entire upper artwork unobstructed) */}
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2.5 p-4 sm:p-5">
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-semibold text-[#ffffff]">
                    {game.name[locale]}
                  </h3>
                  <div className="font-mono-tech mt-1 text-xs text-[#dce4f2]">
                    {game.accountText[locale]}
                    {game.copyNote ? ` · ${game.copyNote[locale]}` : ''}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {game.copyValue && (
                    <button
                      type="button"
                      onClick={() => onCopy(game.copyValue!, game.name[locale])}
                      className="spring-btn inline-flex items-center gap-1.5 rounded-full bg-[#ffffff] px-3 py-1.5 text-xs font-semibold text-[#0e1117]"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>{games.copyBtn[locale]}</span>
                    </button>
                  )}

                  <a
                    href={game.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${game.name[locale]} — ${games.portalBtn[locale]}`}
                    className="spring-btn inline-flex items-center gap-1 rounded-full border border-white/25 bg-[#0a0d13]/82 px-3 py-1.5 text-xs font-medium text-[#f4f6fa] hover:bg-[#0a0d13]"
                  >
                    <span>{games.portalBtn[locale]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
