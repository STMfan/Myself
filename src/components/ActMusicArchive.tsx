import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ASSETS, COPY, LINKS, type Locale } from '../data/profile';

interface ActMusicArchiveProps {
  locale: Locale;
}

export function ActMusicArchive({ locale }: ActMusicArchiveProps) {
  const { music } = COPY;

  return (
    <section
      id="ch-music"
      className="chapter-section relative z-20 mx-auto max-w-7xl px-5 sm:px-10 lg:px-16"
    >
      <div className="border-t pt-12" style={{ borderColor: 'var(--line)' }}>
        <h2 className="reveal-item font-display text-section font-medium">
          {music.heading[locale]}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Bilibili Playlist Vinyl Sleeve with Spring Pull-Out */}
          <div className="reveal-item lg:col-span-6" style={{ '--stagger': '60ms' } as CSSProperties}>
            <a
              href={LINKS.playlist}
              target="_blank"
              rel="noreferrer"
              className="vinyl-sleeve group flex flex-col items-start gap-6 sm:flex-row sm:items-center"
            >
              <div className="relative h-44 w-44 shrink-0 sm:h-48 sm:w-48">
                {/* Sliding dark vinyl record (pure solid/radial shading, zero repeating stripes) */}
                <div
                  aria-hidden="true"
                  className="vinyl-disc absolute inset-2 rounded-full border shadow-xl"
                  style={{
                    background:
                      'radial-gradient(circle at center, #e5e9f0 0%, #e5e9f0 14%, #11151f 15%, #1d2433 64%, #0c0f17 100%)',
                    borderColor: 'rgba(255,255,255,0.16)',
                  }}
                />
                {/* Authentic Bilibili Playlist Cover */}
                <div
                  className="vinyl-cover relative z-10 h-full w-full overflow-hidden rounded-xl border shadow-lg"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <img
                    src={ASSETS.playlistCover}
                    alt={music.playlistTitle[locale]}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="sm:pl-8">
                <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                  {music.playlistTitle[locale]}
                </h3>
                <span
                  className="spring-btn mt-4 inline-flex items-center gap-1.5 rounded-full border px-5 py-2.5 text-xs font-semibold"
                  style={{
                    borderColor: 'var(--line-strong)',
                    backgroundColor: 'var(--surface)',
                    color: 'var(--ink)',
                  }}
                >
                  <span>{music.playlistCta[locale]}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                </span>
              </div>
            </a>
          </div>

          {/* Right: Clean Minimal Reserved Rows for Open-Source Projects & Articles */}
          <div className="reveal-item divide-y border-y lg:col-span-6" style={{ '--stagger': '130ms', borderColor: 'var(--line)' } as CSSProperties}>
            <div className="flex items-center justify-between gap-4 py-6" style={{ borderColor: 'var(--line)' }}>
              <h3 className="font-display text-2xl font-medium">
                {music.projectsTitle[locale]}
              </h3>
              <span className="font-mono-tech text-xs" style={{ color: 'var(--ink-muted)' }}>
                {music.placeholder[locale]}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4 py-6" style={{ borderColor: 'var(--line)' }}>
              <h3 className="font-display text-2xl font-medium">
                {music.articlesTitle[locale]}
              </h3>
              <span className="font-mono-tech text-xs" style={{ color: 'var(--ink-muted)' }}>
                {music.placeholder[locale]}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
