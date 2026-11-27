import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ASSETS, COPY, LINKS, type Locale } from '../data/profile';

interface ActHeroProps {
  locale: Locale;
  onExplore: () => void;
  onJumpContact: () => void;
}

export function ActHero({ locale, onExplore, onJumpContact }: ActHeroProps) {
  const isZh = locale === 'zh';

  return (
    <section
      id="ch-hero"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-5 pb-12 pt-24 sm:px-10 sm:pb-16 lg:px-16"
    >
      {/* Pre-rendered moonlit observatory horizon plate */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={{
          maskImage: 'linear-gradient(180deg, black 0%, black 58%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, black 0%, black 58%, transparent 100%)',
        }}
      >
        <img
          src={ASSETS.heroHorizon}
          alt=""
          aria-hidden="true"
          decoding="async"
          fetchPriority="high"
          className="sda-parallax-plate h-full w-full object-cover object-center"
          style={{ opacity: 'var(--hero-plate-opacity)' }}
        />
      </div>

      <div className="relative z-20 mx-auto w-full max-w-7xl">
        <div
          className="max-w-3xl rounded-2xl p-5 sm:p-0 sm:bg-transparent"
          style={{
            background: 'radial-gradient(ellipse at 25% 65%, var(--bg) 28%, transparent 82%)',
          }}
        >
          <div className="overflow-hidden">
            <h1
              className={`hero-rise-1 font-display font-medium tracking-[-0.02em] ${
                isZh ? 'text-hero-zh' : 'text-hero-en'
              }`}
            >
              {COPY.slogan[locale]}
            </h1>
          </div>

          <p
            className="hero-rise-2 font-display text-hero-echo mt-3 italic sm:mt-4"
            style={{ color: 'var(--ink-muted)' }}
          >
            {isZh ? COPY.slogan.en : COPY.slogan.zh}
          </p>

          <p
            className="hero-rise-2 text-body mt-5 font-medium sm:mt-6"
            style={{ color: 'var(--ink)' }}
          >
            {COPY.heroMeta[locale]}
          </p>

          <div className="hero-rise-3 mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
            <button
              type="button"
              onClick={onExplore}
              className="spring-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              style={{
                backgroundColor: 'var(--ink)',
                color: 'var(--bg)',
              }}
            >
              <span>{COPY.heroCtaPrimary[locale]}</span>
              <ArrowDown className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onJumpContact}
              className="spring-btn inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium"
              style={{
                borderColor: 'var(--line-strong)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              <span>{COPY.heroCtaContact[locale]}</span>
              <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            </button>

            <a
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="spring-btn font-mono-tech inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-xs font-medium"
              style={{ color: 'var(--ink-muted)' }}
            >
              <span>github.com/STMfan</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
