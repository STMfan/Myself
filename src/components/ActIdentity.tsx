import { ArrowUpRight, Copy, MapPin, Terminal, User } from 'lucide-react';
import { ASSETS, LINKS, PROFILE_COPY, type Locale } from '../data/profile';

interface ActIdentityProps {
  locale: Locale;
  onCopy: (text: string, label: string) => void;
}

export function ActIdentity({ locale, onCopy }: ActIdentityProps) {
  const isZh = locale === 'zh';
  const { identity } = PROFILE_COPY;

  return (
    <section
      id="act-identity"
      className="relative z-20 mx-auto max-w-7xl px-5 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="meridian-divider mb-16" />

      <div className="sda-reveal grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left Editorial Manifesto */}
        <div className="lg:col-span-7">
          <p
            className="font-mono-tech mb-4 text-xs tracking-[0.22em]"
            style={{ color: 'var(--gold)' }}
          >
            {identity.eyebrow[locale]}
          </p>

          <h2
            className="font-display font-medium leading-[1.12]"
            style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.6rem)' }}
          >
            {identity.title[locale]}
          </h2>

          <div className="mt-8 space-y-5 text-base leading-[1.85] sm:text-[17px]" style={{ color: 'var(--ink-muted)' }}>
            <p>{identity.bioPrimary[locale]}</p>
            <p>{identity.bioSecondary[locale]}</p>
          </div>

          {/* Poetic Sublunary Pull Quote */}
          <blockquote
            className="mt-9 border-l-2 pl-6"
            style={{ borderColor: 'var(--gold)' }}
          >
            <p
              className="font-display text-xl italic leading-relaxed sm:text-2xl"
              style={{ color: 'var(--ink)' }}
            >
              {identity.quote[locale]}
            </p>
          </blockquote>

          {/* Direct Channels Ribbon */}
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="GITHUB"
              className="observatory-card inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium"
            >
              <span className="font-mono-tech" style={{ color: 'var(--gold)' }}>GH</span>
              <span>STMfan</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>

            <a
              href={LINKS.bilibili}
              target="_blank"
              rel="noreferrer"
              data-cursor="BILI"
              className="observatory-card inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium"
            >
              <span className="font-mono-tech" style={{ color: 'var(--cyan)' }}>BILI</span>
              <span>UID 625979245</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>

            <button
              type="button"
              onClick={() => onCopy(LINKS.email, isZh ? '邮箱地址' : 'Email')}
              data-cursor="COPY"
              className="observatory-card inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium"
            >
              <span className="font-mono-tech" style={{ color: 'var(--gold)' }}>MAIL</span>
              <span>{LINKS.email}</span>
              <Copy className="h-3 w-3 opacity-70" />
            </button>

            <button
              type="button"
              onClick={() => onCopy(LINKS.qq, 'QQ')}
              data-cursor="COPY"
              className="observatory-card inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium"
            >
              <span className="font-mono-tech" style={{ color: 'var(--cyan)' }}>QQ</span>
              <span>{LINKS.qq}</span>
              <Copy className="h-3 w-3 opacity-70" />
            </button>
          </div>
        </div>

        {/* Right Portrait + Structured Dossier Card */}
        <div className="lg:col-span-5">
          <div className="observatory-card corner-ticks overflow-hidden rounded-3xl p-6 sm:p-8">
            {/* Orbital Portrait Frame */}
            <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:gap-6 sm:text-left">
              <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
                <span
                  aria-hidden="true"
                  className="animate-vinyl-spin absolute inset-0 rounded-full border border-dashed"
                  style={{ borderColor: 'var(--gold)' }}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-1.5 rounded-full border"
                  style={{ borderColor: 'var(--line-strong)' }}
                />
                <img
                  src={ASSETS.githubAvatar}
                  alt="STMfan GitHub Avatar"
                  width={96}
                  height={96}
                  loading="lazy"
                  className="relative h-24 w-24 rounded-full object-cover shadow-lg"
                />
              </div>

              <div className="mt-4 sm:mt-0">
                <div className="font-mono-tech text-[11px] tracking-[0.2em]" style={{ color: 'var(--cyan)' }}>
                  OBSERVER // 001
                </div>
                <div className="font-display mt-1 text-3xl font-semibold tracking-tight">
                  STMfan
                </div>
                <div className="mt-1.5 flex flex-wrap items-center justify-center gap-2 text-xs sm:justify-start" style={{ color: 'var(--ink-muted)' }}>
                  <span className="inline-flex items-center gap-1">
                    <User className="h-3.5 w-3.5" style={{ color: 'var(--gold)' }} />
                    {isZh ? '男 / Male' : 'Male'}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--cyan)' }} />
                    {isZh ? '月下界' : 'Sublunary'}
                  </span>
                </div>
              </div>
            </div>

            {/* Structured Dossier Ledger */}
            <dl className="mt-7 divide-y border-t" style={{ borderColor: 'var(--line)' }}>
              {identity.metaRows.map((row) => (
                <div
                  key={row.key.en}
                  className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <dt
                    className="font-mono-tech text-[11px] uppercase tracking-[0.14em]"
                    style={{ color: 'var(--ink-faint)' }}
                  >
                    {row.key[locale]}
                  </dt>
                  <dd className="text-sm font-medium sm:text-right" style={{ color: 'var(--ink)' }}>
                    {row.val[locale]}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Compact System Status Readout */}
            <div
              className="font-mono-tech mt-6 flex items-center justify-between rounded-xl border px-4 py-3 text-[11px]"
              style={{
                borderColor: 'var(--line)',
                background: 'var(--surface-elevated)',
                color: 'var(--ink-muted)',
              }}
            >
              <span className="inline-flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--cyan)' }} />
                <span>debian@sublunary:~$ whoami</span>
              </span>
              <span style={{ color: 'var(--gold)' }}>stmfan</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
