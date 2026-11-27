import { useState } from 'react';
import { Cpu, Layers, Server, Sparkles } from 'lucide-react';
import { ASSETS, PROFILE_COPY, SKILL_DOMAINS, type Locale } from '../data/profile';

interface ActCraftProps {
  locale: Locale;
}

const DOMAIN_ICONS = {
  backend: Cpu,
  debian: Server,
  vibe: Sparkles,
  flutter: Layers,
} as const;

export function ActCraft({ locale }: ActCraftProps) {
  const [selectedId, setSelectedId] = useState<string>(SKILL_DOMAINS[0].id);
  const { craft } = PROFILE_COPY;
  const activeDomain = SKILL_DOMAINS.find((d) => d.id === selectedId) ?? SKILL_DOMAINS[0];

  return (
    <section
      id="act-craft"
      className="relative z-20 mx-auto max-w-7xl px-5 py-24 sm:px-10 sm:py-32 lg:px-16"
    >
      <div className="meridian-divider mb-16" />

      {/* Section Header */}
      <div className="sda-reveal max-w-3xl">
        <p className="font-mono-tech mb-4 text-xs tracking-[0.22em]" style={{ color: 'var(--gold)' }}>
          {craft.eyebrow[locale]}
        </p>
        <h2
          className="font-display font-medium leading-[1.1]"
          style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.8rem)' }}
        >
          {craft.title[locale]}
        </h2>
        <p className="mt-5 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--ink-muted)' }}>
          {craft.subtitle[locale]}
        </p>
      </div>

      {/* Panoramic Editorial Visual Plate (Debian Server Monolith) */}
      <div className="sda-reveal observatory-card corner-ticks relative mt-12 overflow-hidden rounded-3xl">
        <div className="relative h-56 w-full overflow-hidden sm:h-72 lg:h-80">
          <img
            src={ASSETS.serverMonolith}
            alt="Debian server monolith editorial artwork"
            loading="lazy"
            className="sda-parallax-plate h-full w-full object-cover object-center"
            style={{ filter: 'var(--art-filter)' }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(9,11,16,0.82) 0%, rgba(9,11,16,0.34) 55%, rgba(9,11,16,0.72) 100%)',
            }}
          />
          <div className="absolute inset-0 flex flex-col justify-between p-6 text-[#eaf0fa] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono-tech rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[10px] tracking-[0.2em] text-[#d8b26e] backdrop-blur-md">
                {craft.plateCaption[locale]}
              </span>
              <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#67d5e8]">
                {activeDomain.telemetry}
              </span>
            </div>

            <div className="max-w-xl">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/65">
                {activeDomain.code} · {activeDomain.level[locale]}
              </div>
              <div className="font-display mt-1 text-2xl font-medium sm:text-3xl">
                {activeDomain.title[locale]}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive 4-Domain Telemetry Grid */}
      <div className="sda-reveal mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {SKILL_DOMAINS.map((domain) => {
          const Icon = DOMAIN_ICONS[domain.id as keyof typeof DOMAIN_ICONS] ?? Cpu;
          const isSelected = domain.id === selectedId;
          const isBrief = domain.id === 'flutter';

          return (
            <article
              key={domain.id}
              onMouseEnter={() => setSelectedId(domain.id)}
              onClick={() => setSelectedId(domain.id)}
              data-cursor="INSPECT"
              className="observatory-card group cursor-pointer rounded-2xl p-6 sm:p-7"
              style={{
                borderColor: isSelected ? 'var(--line-strong)' : 'var(--line)',
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl border transition-colors"
                    style={{
                      borderColor: isSelected ? 'var(--gold)' : 'var(--line)',
                      background: isSelected ? 'var(--glow-gold)' : 'var(--surface-elevated)',
                      color: isSelected ? 'var(--gold)' : 'var(--cyan)',
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] tracking-[0.2em]" style={{ color: 'var(--ink-faint)' }}>
                      {domain.code} // {domain.level[locale]}
                    </div>
                    <h3 className="mt-0.5 text-lg font-semibold leading-snug">
                      {domain.title[locale]}
                    </h3>
                  </div>
                </div>

                <span
                  className="font-mono-tech shrink-0 rounded-full border px-2.5 py-0.5 text-[10px]"
                  style={{
                    borderColor: isBrief ? 'var(--line)' : 'var(--line-strong)',
                    color: isBrief ? 'var(--ink-muted)' : 'var(--gold)',
                  }}
                >
                  {domain.depth}%
                </span>
              </div>

              <p className="mt-2 font-mono-tech text-[11px]" style={{ color: 'var(--cyan)' }}>
                {domain.subtitle[locale]}
              </p>

              <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                {domain.summary[locale]}
              </p>

              {/* Calibration Bar */}
              <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-[var(--line)]">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${domain.depth}%`,
                    background: isBrief
                      ? 'var(--ink-faint)'
                      : 'linear-gradient(90deg, var(--gold), var(--cyan))',
                  }}
                />
              </div>

              {/* Stack Chips */}
              <div className="mt-5 flex flex-wrap gap-2">
                {domain.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech rounded-md border px-2.5 py-1 text-[11px]"
                    style={{
                      borderColor: 'var(--line)',
                      background: 'var(--surface-elevated)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
