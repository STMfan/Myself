import { ArrowUpRight, CheckCircle2, HeartHandshake, Sparkles } from 'lucide-react';
import { ASSETS, COMMISSION_TRACKS, LINKS, PROFILE_COPY, type Locale } from '../data/profile';

interface ActCollaborationsProps {
  locale: Locale;
  onJumpContact: () => void;
}

export function ActCollaborations({ locale, onJumpContact }: ActCollaborationsProps) {
  const { collaborations } = PROFILE_COPY;

  return (
    <section
      id="act-collab"
      className="relative z-20 mx-auto max-w-7xl px-5 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="meridian-divider mb-16" />

      <div className="sda-reveal max-w-3xl">
        <p className="font-mono-tech mb-4 text-xs tracking-[0.22em]" style={{ color: 'var(--gold)' }}>
          {collaborations.eyebrow[locale]}
        </p>
        <h2
          className="font-display font-medium leading-[1.1]"
          style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.8rem)' }}
        >
          {collaborations.title[locale]}
        </h2>
      </div>

      {/* Paid Small-Scale Commissions Dossier */}
      <div className="sda-reveal observatory-card corner-ticks mt-12 rounded-3xl p-6 sm:p-9">
        <div className="flex flex-col justify-between gap-6 border-b pb-7 lg:flex-row lg:items-end" style={{ borderColor: 'var(--line)' }}>
          <div className="max-w-2xl">
            <span
              className="font-mono-tech inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] tracking-[0.2em]"
              style={{
                borderColor: 'var(--line-strong)',
                background: 'var(--glow-gold)',
                color: 'var(--gold)',
              }}
            >
              <Sparkles className="h-3 w-3" />
              {collaborations.paidBadge[locale]}
            </span>
            <p className="mt-4 text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              {collaborations.paidSummary[locale]}
            </p>
          </div>

          <button
            type="button"
            onClick={onJumpContact}
            data-cursor="INQUIRE"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--gold)',
              color: '#090b10',
            }}
          >
            <span>{collaborations.paidCta[locale]}</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Three Commission Tracks */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {COMMISSION_TRACKS.map((track) => (
            <div
              key={track.id}
              className="flex flex-col justify-between rounded-2xl border p-5 transition-colors hover:border-[var(--line-strong)]"
              style={{
                borderColor: 'var(--line)',
                background: 'var(--surface-elevated)',
              }}
            >
              <div>
                <div className="font-mono-tech text-xs tracking-[0.22em]" style={{ color: 'var(--gold)' }}>
                  TRACK // {track.code}
                </div>
                <h3 className="mt-2 text-lg font-semibold">{track.title[locale]}</h3>
                <p className="font-mono-tech mt-1 text-[11px]" style={{ color: 'var(--cyan)' }}>
                  {track.scope[locale]}
                </p>
                <p className="mt-3.5 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {track.description[locale]}
                </p>
              </div>

              <ul className="mt-5 space-y-2 border-t pt-4" style={{ borderColor: 'var(--line)' }}>
                {track.deliverables.map((item) => (
                  <li key={item.en} className="flex items-start gap-2 text-xs" style={{ color: 'var(--ink)' }}>
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--gold)' }} />
                    <span>{item[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Pro Bono Open Source + MaiBot Feature Split */}
      <div className="sda-reveal mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Pro Bono Open Source Card */}
        <div className="observatory-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
          <div>
            <span
              className="font-mono-tech inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] tracking-[0.2em]"
              style={{
                borderColor: 'var(--line)',
                background: 'var(--glow-cyan)',
                color: 'var(--cyan)',
              }}
            >
              <HeartHandshake className="h-3.5 w-3.5" />
              {collaborations.ossBadge[locale]}
            </span>

            <h3 className="font-display mt-5 text-2xl font-medium leading-snug sm:text-3xl">
              {collaborations.ossTitle[locale]}
            </h3>

            <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-muted)' }}>
              {collaborations.ossDesc[locale]}
            </p>
          </div>

          <div
            className="font-mono-tech mt-8 flex items-center justify-between border-t pt-4 text-[11px]"
            style={{ borderColor: 'var(--line)', color: 'var(--ink-faint)' }}
          >
            <span>DOCS · COMMUNITY · CODE</span>
            <span style={{ color: 'var(--cyan)' }}>PRO BONO</span>
          </div>
        </div>

        {/* MaiBot Featured Contribution Showcase */}
        <div className="observatory-card corner-ticks relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <div className="font-mono-tech text-[10px] tracking-[0.22em]" style={{ color: 'var(--gold)' }}>
                {collaborations.maibotLabel[locale]}
              </div>
              <h3 className="font-display mt-2 text-2xl font-medium sm:text-3xl">
                {collaborations.maibotTitle[locale]}
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--ink-muted)' }}>
                {collaborations.maibotDesc[locale]}
              </p>

              <a
                href={LINKS.maibotDocs}
                target="_blank"
                rel="noreferrer"
                data-cursor="DOCS"
                className="mt-6 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-wide transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
                style={{
                  borderColor: 'var(--line-strong)',
                  background: 'var(--surface-elevated)',
                }}
              >
                <span>{collaborations.maibotLinkLabel[locale]}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="flex justify-center sm:col-span-5">
              <div
                className="animate-subtle-float relative flex h-44 w-44 items-center justify-center rounded-2xl border p-3 sm:h-48 sm:w-48"
                style={{
                  borderColor: 'var(--line-strong)',
                  background: 'radial-gradient(circle at 50% 45%, var(--glow-gold), transparent 72%)',
                }}
              >
                <img
                  src={ASSETS.maibotArtwork}
                  alt="MaiBot Community Mascot"
                  loading="lazy"
                  className="max-h-full max-w-full object-contain drop-shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
