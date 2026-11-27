import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ASSETS, COPY, LINKS, type Locale } from '../data/profile';

interface ActWorkProps {
  locale: Locale;
  onJumpContact: () => void;
}

export function ActWork({ locale, onJumpContact }: ActWorkProps) {
  const { work } = COPY;

  return (
    <section
      id="ch-work"
      className="chapter-section relative z-20 mx-auto max-w-7xl px-5 sm:px-10 lg:px-16"
    >
      <div className="border-t pt-12" style={{ borderColor: 'var(--line)' }}>
        <h2 className="reveal-item font-display text-section font-medium">
          {work.heading[locale]}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Paid Commissions & Pro Bono Open Source (Flat Editorial List) */}
          <div className="reveal-item space-y-10 lg:col-span-6" style={{ '--stagger': '60ms' } as CSSProperties}>
            <div>
              <h3 className="text-sub font-semibold" style={{ color: 'var(--ink)' }}>
                {work.paidTitle[locale]}
              </h3>

              <ul className="mt-4 divide-y border-y" style={{ borderColor: 'var(--line)' }}>
                {work.paidItems.map((item) => (
                  <li
                    key={item.en}
                    className="py-3.5 text-body font-medium"
                    style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                  >
                    {item[locale]}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>
                  {work.paidNote[locale]}
                </p>
                <button
                  type="button"
                  onClick={onJumpContact}
                  className="spring-btn inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  <span>{work.paidAction[locale]}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="border-t pt-7" style={{ borderColor: 'var(--line)' }}>
              <h3 className="text-sub font-semibold" style={{ color: 'var(--ink)' }}>
                {work.ossTitle[locale]}
              </h3>
              <p className="text-body mt-2.5 leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                {work.ossNote[locale]}
              </p>
            </div>
          </div>

          {/* Right: MaiBot Visual Feature Plate */}
          <div className="reveal-item lg:col-span-6" style={{ '--stagger': '140ms' } as CSSProperties}>
            <div
              className="media-tile flex flex-col items-center gap-6 rounded-2xl border p-6 sm:flex-row sm:p-8"
              style={{
                borderColor: 'var(--line)',
                backgroundColor: 'var(--surface)',
              }}
            >
              <div className="animate-subtle-float flex h-44 w-44 shrink-0 items-center justify-center sm:h-48 sm:w-48">
                <img
                  src={ASSETS.maibotArtwork}
                  alt="MaiBot Illustration"
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="text-center sm:text-left">
                <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                  MaiBot
                </h3>
                <p className="text-body mt-2.5 leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {work.maibotRole[locale]}
                </p>
                <a
                  href={LINKS.maibotDocs}
                  target="_blank"
                  rel="noreferrer"
                  className="spring-btn mt-5 inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold"
                  style={{
                    borderColor: 'var(--line-strong)',
                    color: 'var(--ink)',
                  }}
                >
                  <span>{work.maibotCta[locale]}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
