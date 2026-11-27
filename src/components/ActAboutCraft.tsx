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
      {/* Compact Crisp Identity Header (128px Retina-sharp GitHub Avatar) */}
      <div
        className="reveal-item border-t pt-12"
        style={{ '--stagger': '0ms', borderColor: 'var(--line)' } as CSSProperties}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
          <div
            className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border sm:h-28 sm:w-28"
            style={{ borderColor: 'var(--line)', backgroundColor: 'var(--surface)' }}
          >
            <img
              src={ASSETS.githubAvatar}
              alt="STMfan Avatar"
              width={112}
              height={112}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="max-w-2xl">
            <h2 className="font-display text-section font-medium">
              {about.heading[locale]}
            </h2>
            <p className="text-body mt-3 leading-[1.8]" style={{ color: 'var(--ink-muted)' }}>
              {about.bio[locale]}
            </p>
          </div>
        </div>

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

      {/* Panoramic Server Monolith Plate (Ratio-matched so moon & spires never clip) */}
      <div
        className="reveal-item media-tile mt-12 overflow-hidden rounded-2xl border"
        style={{ '--stagger': '100ms', borderColor: 'var(--line)' } as CSSProperties}
      >
        <div className="relative aspect-[16/8.2] max-h-[430px] w-full overflow-hidden">
          <img
            src={ASSETS.serverMonolith}
            alt="Debian servers and Python backend artwork"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[50%_38%]"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, transparent 48%, rgba(10, 13, 19, 0.82) 100%)',
            }}
          />
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3 sm:bottom-6 sm:left-7 sm:right-7">
            <h3 className="font-display text-sub font-medium text-[#f4f6fa]">
              {about.skillsHeading[locale]}
            </h3>
            <span className="font-mono-tech text-xs text-[#dce4f2]">
              Python · FastAPI · Debian · Vibe Coding
            </span>
          </div>
        </div>
      </div>

      {/* Flat Hairline Skill Index */}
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
