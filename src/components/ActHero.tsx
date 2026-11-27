import { ArrowDown, ArrowUpRight, Compass } from 'lucide-react';
import { ASSETS, LINKS, PROFILE_COPY, type Locale } from '../data/profile';

interface ActHeroProps {
  locale: Locale;
  onEnterDescent: () => void;
  onJumpContact: () => void;
}

export function ActHero({ locale, onEnterDescent, onJumpContact }: ActHeroProps) {
  const isZh = locale === 'zh';

  return (
    <section
      id="act-hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-4 pb-8 pt-20 sm:px-10 sm:pb-12 sm:pt-24 lg:px-16"
    >
      {/* Bespoke Atmospheric Observatory Horizon Plate with Seamless Fade */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={{
          maskImage: 'linear-gradient(180deg, black 0%, black 66%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, black 0%, black 66%, transparent 100%)',
        }}
      >
        <img
          src={ASSETS.heroHorizon}
          alt=""
          aria-hidden="true"
          decoding="async"
          fetchPriority="high"
          className="sda-parallax-plate h-full w-full object-cover object-center"
          style={{
            filter: 'var(--art-filter)',
            opacity: 'var(--art-plate-opacity)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, var(--vignette-top) 0%, transparent 45%, transparent 100%)',
          }}
        />
      </div>

      {/* Top Editorial Telemetry Strip */}
      <div
        className="relative z-20 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 border-b pb-3 sm:pb-4"
        style={{ borderColor: 'var(--line)' }}
      >
        <div
          className="font-mono-tech flex items-center gap-2.5 text-[10px] tracking-[0.18em] sm:text-[11px]"
          style={{ color: 'var(--ink-muted)' }}
        >
          <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
            <span
              className="animate-pulse-beacon absolute inline-flex h-full w-full rounded-full"
              style={{ backgroundColor: 'var(--cyan)' }}
            />
            <span
              className="relative inline-flex h-2 w-2 rounded-full sm:h-2.5 sm:w-2.5"
              style={{ backgroundColor: 'var(--cyan)' }}
            />
          </span>
          <span>OBSERVATORY V3 // SINGLE-TAKE</span>
        </div>
        <div
          className="font-mono-tech flex items-center gap-4 text-[10px] tracking-[0.16em] sm:text-[11px]"
          style={{ color: 'var(--ink-muted)' }}
        >
          <span>LAT 00°00′N</span>
          <span style={{ color: 'var(--gold)' }}>STMfan · MALE</span>
        </div>
      </div>

      {/* Monumental Hero Composition */}
      <div className="relative z-20 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-end gap-8 py-6 sm:gap-10 sm:py-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] sm:mb-5 sm:px-3.5 sm:py-1.5 sm:text-xs"
            style={{ borderColor: 'var(--line-strong)', background: 'var(--surface)' }}
          >
            <Compass className="h-3.5 w-3.5" style={{ color: 'var(--gold)' }} />
            <span className="font-mono-tech tracking-[0.15em]" style={{ color: 'var(--gold)' }}>
              {isZh ? '个人主页 · 月下观测室' : 'PERSONAL OBSERVATORY · SUBLUNARY'}
            </span>
          </div>

          <h1
            className={`font-display font-medium tracking-[-0.02em] ${
              isZh ? 'text-hero-zh' : 'text-hero-en'
            }`}
          >
            <span className="block">{PROFILE_COPY.slogan[locale]}</span>
          </h1>

          {/* Secondary bilingual echo line */}
          <p
            className="font-display text-hero-echo mt-3 italic tracking-wide sm:mt-4"
            style={{ color: 'var(--gold)' }}
          >
            {isZh ? PROFILE_COPY.slogan.en : PROFILE_COPY.slogan.zh}
          </p>

          <p
            className="text-lead-fluid mt-5 max-w-2xl leading-relaxed sm:mt-6"
            style={{ color: 'var(--ink-muted)' }}
          >
            {PROFILE_COPY.heroLead[locale]}
          </p>

          {/* Primary Action Pair */}
          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
            <button
              type="button"
              onClick={onEnterDescent}
              data-cursor="DESCEND"
              className="group inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition-transform duration-200 hover:-translate-y-0.5 sm:px-6 sm:py-3.5 sm:text-sm"
              style={{
                backgroundColor: 'var(--ink)',
                color: 'var(--bg)',
              }}
            >
              <span>{isZh ? '开启观测旅程' : 'Begin Descent'}</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onJumpContact}
              data-cursor="SIGNAL"
              className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-medium transition-colors hover:border-[var(--gold)] sm:px-6 sm:py-3.5 sm:text-sm"
              style={{
                borderColor: 'var(--line-strong)',
                background: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              <span>{isZh ? '委托与联络' : 'Commissions & Signal'}</span>
              <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--gold)' }} />
            </button>

            <a
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="GITHUB"
              className="font-mono-tech inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[11px] tracking-widest transition-colors hover:text-[var(--gold)] sm:px-4 sm:py-3 sm:text-xs"
              style={{ color: 'var(--ink-muted)' }}
            >
              <span>github.com/STMfan</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Right Telemetry Index Card */}
        <div className="lg:col-span-4">
          <div className="observatory-card corner-ticks rounded-2xl p-5 sm:p-6">
            <div
              className="mb-4 flex items-center justify-between border-b pb-2.5"
              style={{ borderColor: 'var(--line)' }}
            >
              <span className="font-mono-tech text-[10px] tracking-[0.22em]" style={{ color: 'var(--gold)' }}>
                FIELD TELEMETRY
              </span>
              <span className="font-mono-tech text-[10px]" style={{ color: 'var(--cyan)' }}>
                ONLINE
              </span>
            </div>
            <dl className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:grid-cols-1">
              {PROFILE_COPY.heroStats.map((item) => (
                <div key={item.label.en} className="space-y-0.5">
                  <dt
                    className="font-mono-tech text-[10px] uppercase tracking-[0.16em]"
                    style={{ color: 'var(--ink-faint)' }}
                  >
                    {item.label[locale]}
                  </dt>
                  <dd className="text-xs font-medium sm:text-sm" style={{ color: 'var(--ink)' }}>
                    {item.value[locale]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between pt-2">
        <button
          type="button"
          onClick={onEnterDescent}
          data-cursor="SCROLL"
          className="font-mono-tech group flex items-center gap-3 text-[10px] tracking-[0.2em] transition-colors hover:text-[var(--gold)] sm:text-[11px]"
          style={{ color: 'var(--ink-muted)' }}
        >
          <span
            className="inline-block h-px w-8 transition-all duration-300 group-hover:w-14 sm:w-10"
            style={{ backgroundColor: 'var(--gold)' }}
          />
          <span>{PROFILE_COPY.heroScrollHint[locale]}</span>
        </button>

        <span
          className="font-mono-tech hidden text-[11px] tracking-[0.2em] sm:inline"
          style={{ color: 'var(--ink-faint)' }}
        >
          01 / 07
        </span>
      </div>
    </section>
  );
}
