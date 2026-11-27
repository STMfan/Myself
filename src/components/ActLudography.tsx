import { useState } from 'react';
import { ArrowUpRight, Copy, Gamepad2, Sparkles } from 'lucide-react';
import { ASSETS, CHARACTERS, GAMES, PROFILE_COPY, type Locale } from '../data/profile';

interface ActLudographyProps {
  locale: Locale;
  onCopy: (text: string, label: string) => void;
}

export function ActLudography({ locale, onCopy }: ActLudographyProps) {
  const [activeCharId, setActiveCharId] = useState<string>(CHARACTERS[0].id);
  const { ludography } = PROFILE_COPY;
  const activeChar = CHARACTERS.find((c) => c.id === activeCharId) ?? CHARACTERS[0];

  return (
    <section
      id="act-ludography"
      className="relative z-20 mx-auto max-w-7xl px-5 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="meridian-divider mb-16" />

      {/* Section Title + Phigros-Inspired Dynamic Judgment Line Strip */}
      <div className="sda-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <p className="font-mono-tech mb-4 text-xs tracking-[0.22em]" style={{ color: 'var(--gold)' }}>
            {ludography.eyebrow[locale]}
          </p>
          <h2
            className="font-display font-medium leading-[1.1]"
            style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.8rem)' }}
          >
            {ludography.title[locale]}
          </h2>
          <p className="mt-5 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-muted)' }}>
            {ludography.subtitle[locale]}
          </p>
        </div>

        {/* Miniature Kinetic Judgment Line Visualizer */}
        <div
          aria-hidden="true"
          className="relative hidden h-14 w-64 overflow-hidden rounded-full border lg:flex lg:items-center lg:justify-center"
          style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}
        >
          <div
            className="animate-phigros-scan h-[2px] w-44 rounded-full"
            style={{
              background: 'linear-gradient(90deg, transparent, var(--cyan), var(--gold), transparent)',
            }}
          />
          <span
            className="font-mono-tech absolute bottom-1.5 text-[9px] tracking-[0.22em]"
            style={{ color: 'var(--ink-faint)' }}
          >
            JUDGMENT LINE // SYNC
          </span>
        </div>
      </div>

      {/* Part A: 5 Games Played */}
      <div className="sda-reveal mt-12">
        <div className="mb-5 flex items-center gap-2.5">
          <Gamepad2 className="h-4 w-4" style={{ color: 'var(--gold)' }} />
          <h3 className="font-mono-tech text-xs font-semibold tracking-[0.22em]" style={{ color: 'var(--ink-muted)' }}>
            {ludography.gamesHeading[locale]}
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((game) => (
            <article
              key={game.id}
              className="observatory-card group flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono-tech text-[10px] tracking-[0.2em]"
                    style={{ color: game.accent }}
                  >
                    {game.code} · {game.bpmOrMeta}
                  </span>
                  <a
                    href={game.url}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="PORTAL"
                    aria-label={`${game.name[locale]} — ${ludography.openSiteHint[locale]}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full border transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
                    style={{ borderColor: 'var(--line)', color: 'var(--ink-muted)' }}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <h4 className="font-display mt-3 text-2xl font-semibold tracking-tight">
                  {game.name[locale]}
                  {locale === 'zh' && game.name.zh !== game.name.en && (
                    <span className="ml-2 font-sans text-xs font-normal" style={{ color: 'var(--ink-faint)' }}>
                      {game.name.en}
                    </span>
                  )}
                </h4>
                <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {game.genre[locale]}
                </p>
              </div>

              {/* Account / UID Readout */}
              <div
                className="mt-6 rounded-xl border p-3.5"
                style={{
                  borderColor: 'var(--line)',
                  background: 'var(--surface-elevated)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div
                      className="font-mono-tech text-[10px] uppercase tracking-[0.16em]"
                      style={{ color: 'var(--ink-faint)' }}
                    >
                      {game.accountLabel[locale]}
                    </div>
                    <div className="font-mono-tech mt-0.5 text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                      {game.accountValue ?? game.accountNote?.[locale]}
                    </div>
                  </div>

                  {game.copyValue && (
                    <button
                      type="button"
                      onClick={() => onCopy(game.copyValue!, `${game.name[locale]} ${game.accountLabel[locale]}`)}
                      data-cursor="COPY ID"
                      className="font-mono-tech inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
                      style={{
                        borderColor: 'var(--line)',
                        color: 'var(--ink-muted)',
                      }}
                    >
                      <Copy className="h-3 w-3" />
                      <span>{ludography.copyIdHint[locale]}</span>
                    </button>
                  )}
                </div>

                {game.accountValue && game.accountNote && (
                  <div className="mt-2 text-[11px]" style={{ color: 'var(--cyan)' }}>
                    {game.accountNote[locale]}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Part B: 5 Favorite Characters Interactive Constellation */}
      <div className="sda-reveal mt-16">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-4 w-4" style={{ color: 'var(--gold)' }} />
            <h3 className="font-mono-tech text-xs font-semibold tracking-[0.22em]" style={{ color: 'var(--ink-muted)' }}>
              {ludography.charsHeading[locale]}
            </h3>
          </div>
          <span className="font-mono-tech text-[11px]" style={{ color: 'var(--ink-faint)' }}>
            {ludography.charsNote[locale]}
          </span>
        </div>

        <div className="observatory-card corner-ticks relative overflow-hidden rounded-3xl">
          {/* Bespoke Abstract Ludography Motif Background */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src={ASSETS.ludographyMotif}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-full w-full object-cover object-center opacity-25"
              style={{ filter: 'var(--art-filter)' }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(125deg, var(--surface-strong) 18%, transparent 100%)',
              }}
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:items-center">
            {/* Character Crest Selector List */}
            <div className="flex flex-col gap-2.5 lg:col-span-5">
              {CHARACTERS.map((char, index) => {
                const isActive = char.id === activeChar.id;
                return (
                  <button
                    key={char.id}
                    type="button"
                    onMouseEnter={() => setActiveCharId(char.id)}
                    onClick={() => setActiveCharId(char.id)}
                    data-cursor="FOCUS"
                    aria-pressed={isActive}
                    className="group flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-all duration-300"
                    style={{
                      borderColor: isActive ? char.accent : 'var(--line)',
                      background: isActive ? 'var(--surface-strong)' : 'var(--surface)',
                      transform: isActive ? 'translateX(6px)' : 'translateX(0)',
                    }}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-full border text-sm"
                        style={{
                          borderColor: isActive ? char.accent : 'var(--line)',
                          color: char.accent,
                        }}
                      >
                        {char.glyph}
                      </span>
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-base font-semibold">{char.zhName}</span>
                          <span className="font-mono-tech text-xs" style={{ color: 'var(--ink-muted)' }}>
                            {char.enName}
                          </span>
                        </div>
                        <div className="text-[11px]" style={{ color: 'var(--ink-faint)' }}>
                          {char.source[locale]}
                        </div>
                      </div>
                    </div>

                    <span className="font-mono-tech text-[10px]" style={{ color: isActive ? char.accent : 'var(--ink-faint)' }}>
                      0{index + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Character Illuminated Dossier */}
            <div className="lg:col-span-7">
              <div
                className="rounded-2xl border p-6 sm:p-8"
                style={{
                  borderColor: 'var(--line-strong)',
                  background: 'var(--surface-strong)',
                  backdropFilter: 'blur(18px)',
                }}
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className="font-mono-tech rounded-full border px-3 py-1 text-[10px] tracking-[0.2em]"
                    style={{ borderColor: activeChar.accent, color: activeChar.accent }}
                  >
                    {activeChar.archetype[locale]}
                  </span>
                  <span
                    className="font-display text-4xl leading-none"
                    style={{ color: activeChar.accent }}
                    aria-hidden="true"
                  >
                    {activeChar.glyph}
                  </span>
                </div>

                <div className="mt-6">
                  <div className="font-display text-4xl font-semibold sm:text-5xl">
                    {locale === 'zh' ? activeChar.zhName : activeChar.enName}
                  </div>
                  <div
                    className="font-display mt-1 text-xl italic sm:text-2xl"
                    style={{ color: 'var(--gold)' }}
                  >
                    {locale === 'zh' ? activeChar.enName : activeChar.zhName}
                  </div>
                </div>

                <p className="font-mono-tech mt-4 text-xs tracking-wider" style={{ color: 'var(--ink-faint)' }}>
                  {activeChar.source[locale]}
                </p>

                <p className="mt-5 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-muted)' }}>
                  {activeChar.epithet[locale]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
