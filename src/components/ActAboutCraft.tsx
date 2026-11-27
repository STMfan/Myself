import type { CSSProperties } from 'react';
import { ASSETS, COPY, SKILL_ROWS, type Locale } from '../data/profile';

interface ActAboutCraftProps {
  locale: Locale;
}

export function ActAboutCraft({ locale }: ActAboutCraftProps) {
  const { about } = COPY;

  return (
    <section
      id="ch-about"
      className="chapter-section relative z-20 mx-auto max-w-7xl px-5 sm:px-10 lg:px-16"
    >
      {/* Top Split: Portrait + Minimal Bio */}
      <div className="grid grid-cols-1 gap-10 border-t pt-12 lg:grid-cols-12 lg:items-start lg:gap-12" style={{ borderColor: 'var(--line)' }}>
        <div className="reveal-item lg:col-span-4" style={{ '--stagger': '0ms' } as CSSProperties}>
          <div className="media-tile overflow-hidden rounded-2xl border" style={{ borderColor: 'var(--line)', backgroundColor: 'var(--surface)' }}>
            <img
              src={ASSETS.githubAvatar}
              alt="STMfan Avatar"
              width={320}
              height={320}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full object-cover"
            />
          </div>
        </div>

        <div className="reveal-item lg:col-span-8" style={{ '--stagger': '90ms' } as CSSProperties}>
          <h2 className="font-display text-section font-medium">
            {about.heading[locale]}
          </h2>

          <p className="text-body mt-5 max-w-2xl leading-[1.85]" style={{ color: 'var(--ink-muted)' }}>
            {about.bio[locale]}
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-5 border-t pt-6 sm:grid-cols-3" style={{ borderColor: 'var(--line)' }}>
            {about.facts.map((fact) => (
              <div key={fact.label.en}>
                <dt className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                  {fact.label[locale]}
                </dt>
                <dd className="mt-1.5 text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                  {fact.value[locale]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Panoramic Server Monolith Art Plate */}
      <div
        className="reveal-item media-tile mt-14 overflow-hidden rounded-2xl border"
        style={{ '--stagger': '120ms', borderColor: 'var(--line)' } as CSSProperties}
      >
        <div className="relative h-48 w-full overflow-hidden sm:h-64 lg:h-72">
          <img
            src={ASSETS.serverMonolith}
            alt="Debian servers and Python backend artwork"
            loading="lazy"
            decoding="async"
            className="sda-parallax-plate h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, transparent 35%, rgba(10, 13, 19, 0.78) 100%)',
            }}
          />
          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-6 sm:left-7 sm:right-7">
            <h3 className="font-display text-sub font-medium text-[#f4f6fa]">
              {about.skillsHeading[locale]}
            </h3>
            <span className="font-mono-tech text-xs text-[#d6deeb]">
              Python · FastAPI · Debian · Vibe Coding
            </span>
          </div>
        </div>
      </div>

      {/* Flat Hairline Skill Index (Zero nested cards, zero fake percentages) */}
      <div className="mt-6 divide-y border-b" style={{ borderColor: 'var(--line)' }}>
        {SKILL_ROWS.map((skill, idx) => (
          <div
            key={skill.id}
            className="reveal-item group grid grid-cols-1 gap-3 py-5 transition-transform duration-500 ease-[var(--ease-quint-out)] hover:translate-x-1.5 md:grid-cols-12 md:items-center"
            style={{ '--stagger': `${idx * 65}ms`, borderColor: 'var(--line)' } as CSSProperties}
          >
            <div className="md:col-span-4">
              <div className="font-mono-tech text-base font-semibold" style={{ color: 'var(--ink)' }}>
                {skill.name}
              </div>
            </div>

            <div className="md:col-span-5">
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                {skill.note[locale]}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 md:col-span-3 md:justify-end">
              {skill.tags.map((tag) => (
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
          </div>
        ))}
      </div>
    </section>
  );
}
