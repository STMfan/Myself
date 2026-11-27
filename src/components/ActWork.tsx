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
        <div className="reveal-item flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-display text-section font-medium">
            {work.heading[locale]}
          </h2>
          <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>
            {work.ossNote[locale]}
          </p>
        </div>

        {/* Open Source Contributions — #1 Synaxis (first), #2 MaiBot */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* #1 Synaxis Flagship Open Source Showcase */}
          <article
            className="reveal-item media-tile flex flex-col justify-between gap-6 rounded-2xl border p-6 sm:p-8 lg:col-span-7"
            style={{
              '--stagger': '60ms',
              borderColor: 'var(--line)',
              backgroundColor: 'var(--surface)',
            } as CSSProperties}
          >
            <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
              <div className="sm:col-span-7">
                <h3 className="font-display text-3xl font-semibold">Synaxis</h3>
                <p className="text-body mt-3 leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {work.synaxisDesc[locale]}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {['FastAPI', 'SQLite', 'SSE', 'Preact', 'Tauri'].map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-tech rounded-full px-3 py-1 text-xs"
                      style={{
                        backgroundColor: 'var(--surface-subtle)',
                        color: 'var(--ink)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a
                    href={LINKS.synaxisBackend}
                    target="_blank"
                    rel="noreferrer"
                    className="spring-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--ink)',
                      color: 'var(--bg)',
                    }}
                  >
                    <span>{work.synaxisBackendBtn[locale]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={LINKS.synaxisFrontend}
                    target="_blank"
                    rel="noreferrer"
                    className="spring-btn inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold"
                    style={{
                      borderColor: 'var(--line-strong)',
                      color: 'var(--ink)',
                    }}
                  >
                    <span>{work.synaxisFrontendBtn[locale]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  </a>
                </div>
              </div>

              {/* Dual real app previews (full unclipped portrait screenshots) */}
              <div className="flex items-center justify-center gap-3 sm:col-span-5">
                <img
                  src={ASSETS.synaxisAsk}
                  alt="Synaxis Ask Interface Preview"
                  loading="lazy"
                  decoding="async"
                  className="h-52 w-auto rounded-xl border object-contain shadow-md sm:h-56"
                  style={{ borderColor: 'var(--line)' }}
                />
                <img
                  src={ASSETS.synaxisDerivative}
                  alt="Synaxis Math Solution Preview"
                  loading="lazy"
                  decoding="async"
                  className="hidden h-52 w-auto translate-y-3 rounded-xl border object-contain shadow-md sm:block sm:h-56"
                  style={{ borderColor: 'var(--line)' }}
                />
              </div>
            </div>
          </article>

          {/* #2 MaiBot Contribution (placed after Synaxis) */}
          <article
            className="reveal-item media-tile flex flex-col items-center justify-between gap-6 rounded-2xl border p-6 sm:flex-row sm:p-8 lg:col-span-5"
            style={{
              '--stagger': '130ms',
              borderColor: 'var(--line)',
              backgroundColor: 'var(--surface)',
            } as CSSProperties}
          >
            <div className="text-center sm:text-left">
              <h3 className="font-display text-3xl font-semibold">MaiBot</h3>
              <p className="text-body mt-3 leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                {work.maibotRole[locale]}
              </p>
              <a
                href={LINKS.maibotDocs}
                target="_blank"
                rel="noreferrer"
                className="spring-btn mt-6 inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold"
                style={{
                  borderColor: 'var(--line-strong)',
                  color: 'var(--ink)',
                }}
              >
                <span>{work.maibotCta[locale]}</span>
                <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              </a>
            </div>

            <div className="animate-subtle-float flex h-44 w-36 shrink-0 items-center justify-center sm:h-48 sm:w-40">
              <img
                src={ASSETS.maibotArtwork}
                alt="MaiBot Illustration"
                loading="lazy"
                decoding="async"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </article>
        </div>

        {/* Paid Small-Scale Commissions — Flat Editorial Ledger */}
        <div
          className="reveal-item mt-12 border-t pt-8"
          style={{ '--stagger': '180ms', borderColor: 'var(--line)' } as CSSProperties}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-sub font-semibold" style={{ color: 'var(--ink)' }}>
              {work.paidTitle[locale]}
            </h3>
            <div className="flex items-center gap-4">
              <span className="text-sm" style={{ color: 'var(--ink-muted)' }}>
                {work.paidNote[locale]}
              </span>
              <button
                type="button"
                onClick={onJumpContact}
                className="spring-btn inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold"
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

          <ul className="mt-5 grid grid-cols-1 gap-4 border-t pt-5 md:grid-cols-3" style={{ borderColor: 'var(--line)' }}>
            {work.paidItems.map((item) => (
              <li
                key={item.en}
                className="text-body font-medium"
                style={{ color: 'var(--ink)' }}
              >
                {item[locale]}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
