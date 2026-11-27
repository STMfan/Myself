import { ArrowUpRight, BookOpen, Disc3, FolderGit2, Radio } from 'lucide-react';
import { ASSETS, LINKS, PROFILE_COPY, type Locale } from '../data/profile';

interface ActFrequencyArchiveProps {
  locale: Locale;
}

export function ActFrequencyArchive({ locale }: ActFrequencyArchiveProps) {
  const { archive } = PROFILE_COPY;

  return (
    <section
      id="act-archive"
      className="relative z-20 mx-auto max-w-7xl px-5 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="meridian-divider mb-16" />

      <div className="sda-reveal max-w-3xl">
        <p className="font-mono-tech mb-4 text-xs tracking-[0.22em]" style={{ color: 'var(--gold)' }}>
          {archive.eyebrow[locale]}
        </p>
        <h2
          className="font-display font-medium leading-[1.1]"
          style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.8rem)' }}
        >
          {archive.title[locale]}
        </h2>
      </div>

      <div className="sda-reveal mt-12 grid grid-cols-1 gap-7 lg:grid-cols-12">
        {/* Left: Acoustic Frequency — Bilibili Playlist Turntable Card */}
        <article className="observatory-card corner-ticks flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span
                className="font-mono-tech inline-flex items-center gap-2 text-[10px] tracking-[0.22em]"
                style={{ color: 'var(--cyan)' }}
              >
                <Radio className="h-3.5 w-3.5" />
                {archive.playlistTag[locale]}
              </span>
              <span className="font-mono-tech text-[10px]" style={{ color: 'var(--ink-faint)' }}>
                FID 4151524245
              </span>
            </div>

            {/* Cover + Spinning Lunar Vinyl Plate */}
            <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row">
              <div className="relative flex h-44 w-44 shrink-0 items-center justify-center">
                {/* Outer Vinyl Disc */}
                <div
                  className="animate-vinyl-spin absolute inset-0 rounded-full border shadow-xl"
                  style={{
                    borderColor: 'var(--line-strong)',
                    background:
                      'repeating-radial-gradient(circle at center, rgba(216,178,110,0.16) 0px, rgba(216,178,110,0.16) 1px, transparent 1px, transparent 6px)',
                  }}
                />
                {/* Playlist Cover Artwork (no-referrer for Bilibili CDN) */}
                <div
                  className="relative h-32 w-32 overflow-hidden rounded-full border-2 shadow-lg"
                  style={{ borderColor: 'var(--gold)' }}
                >
                  <img
                    src={ASSETS.playlistCover}
                    alt={archive.playlistTitle[locale]}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  {/* Center Spindle Hole */}
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border"
                    style={{ background: 'var(--bg)', borderColor: 'var(--gold)' }}
                  />
                </div>
              </div>

              <div>
                <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                  {archive.playlistTitle[locale]}
                </h3>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {archive.playlistDesc[locale]}
                </p>

                <a
                  href={LINKS.playlist}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="LISTEN"
                  className="mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition-transform duration-300 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--ink)',
                    color: 'var(--bg)',
                  }}
                >
                  <Disc3 className="h-4 w-4" />
                  <span>{archive.playlistCta[locale]}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Stylized Static Harmonic Bar */}
          <div className="mt-7 flex items-end gap-1.5 border-t pt-4" style={{ borderColor: 'var(--line)' }} aria-hidden="true">
            {[28, 48, 72, 42, 86, 60, 34, 78, 92, 54, 40, 68, 84, 52, 36, 62, 74, 46].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-full"
                style={{
                  height: `${Math.round(h * 0.24)}px`,
                  background: i % 3 === 0 ? 'var(--gold)' : 'var(--line-strong)',
                  opacity: 0.72,
                }}
              />
            ))}
          </div>
        </article>

        {/* Right: Observatory Vault — Reserved Placeholders for Open-Source Projects & Articles */}
        <div className="flex flex-col gap-5 lg:col-span-6">
          <div className="font-mono-tech text-[10px] tracking-[0.22em]" style={{ color: 'var(--gold)' }}>
            {archive.vaultTag[locale]}
          </div>

          {/* Reserved Slot 01: Open-Source Projects */}
          <div
            className="observatory-card flex-1 rounded-3xl border-dashed p-6 sm:p-7"
            style={{ borderStyle: 'dashed', borderColor: 'var(--line-strong)' }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl border"
                  style={{ borderColor: 'var(--line)', color: 'var(--gold)' }}
                >
                  <FolderGit2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-medium">{archive.vaultProjectsTitle[locale]}</h3>
                  <div className="font-mono-tech mt-0.5 text-[10px] tracking-[0.18em]" style={{ color: 'var(--cyan)' }}>
                    {archive.vaultProjectsStatus[locale]}
                  </div>
                </div>
              </div>
              <span className="font-mono-tech text-[11px]" style={{ color: 'var(--ink-faint)' }}>
                BAY-01
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              {archive.vaultProjectsDesc[locale]}
            </p>
          </div>

          {/* Reserved Slot 02: Articles */}
          <div
            className="observatory-card flex-1 rounded-3xl border-dashed p-6 sm:p-7"
            style={{ borderStyle: 'dashed', borderColor: 'var(--line-strong)' }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl border"
                  style={{ borderColor: 'var(--line)', color: 'var(--cyan)' }}
                >
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-medium">{archive.vaultArticlesTitle[locale]}</h3>
                  <div className="font-mono-tech mt-0.5 text-[10px] tracking-[0.18em]" style={{ color: 'var(--gold)' }}>
                    {archive.vaultArticlesStatus[locale]}
                  </div>
                </div>
              </div>
              <span className="font-mono-tech text-[11px]" style={{ color: 'var(--ink-faint)' }}>
                BAY-02
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              {archive.vaultArticlesDesc[locale]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
