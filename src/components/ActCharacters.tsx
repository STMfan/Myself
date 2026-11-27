import { useState } from 'react';
import type { CSSProperties } from 'react';
import { CHARACTERS, COPY, type Locale } from '../data/profile';

interface ActCharactersProps {
  locale: Locale;
}

export function ActCharacters({ locale }: ActCharactersProps) {
  const [activeId, setActiveId] = useState<string>(CHARACTERS[0].id);
  const { characters } = COPY;
  const activeChar = CHARACTERS.find((c) => c.id === activeId) ?? CHARACTERS[0];

  return (
    <section
      id="ch-characters"
      className="chapter-section relative z-20 mx-auto max-w-7xl px-5 sm:px-10 lg:px-16"
    >
      <div className="border-t pt-12" style={{ borderColor: 'var(--line)' }}>
        <div className="reveal-item flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-display text-section font-medium">
            {characters.heading[locale]}
          </h2>
          <span className="text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
            {characters.hint[locale]}
          </span>
        </div>

        {/* Desktop / Landscape Interactive 5-Poster Spring Accordion */}
        <div className="reveal-item mt-9 hidden h-[460px] gap-3 md:flex lg:h-[540px]" style={{ '--stagger': '80ms' } as CSSProperties}>
          {CHARACTERS.map((char) => {
            const isActive = char.id === activeId;
            return (
              <button
                key={char.id}
                type="button"
                onMouseEnter={() => setActiveId(char.id)}
                onFocus={() => setActiveId(char.id)}
                onClick={() => setActiveId(char.id)}
                aria-pressed={isActive}
                className="char-poster group relative h-full min-w-0 overflow-hidden rounded-2xl border text-left focus-visible:outline-2"
                style={{
                  flexGrow: isActive ? 3.1 : 1,
                  flexBasis: 0,
                  borderColor: isActive ? 'var(--accent)' : 'var(--line)',
                  backgroundColor: char.isCutout ? '#121824' : '#0b0e15',
                }}
              >
                <img
                  src={char.image}
                  alt={`${char.zhName} ${char.enName}`}
                  loading="lazy"
                  decoding="async"
                  className={
                    char.isCutout
                      ? 'h-full w-full object-contain object-top pt-3'
                      : 'h-full w-full object-cover'
                  }
                  style={{
                    objectPosition: char.objectPosition,
                    transform: isActive ? 'scale(1.03)' : 'scale(1.08)',
                    filter: isActive ? 'saturate(1.04) brightness(1)' : 'saturate(0.72) brightness(0.76)',
                  }}
                />

                {/* Bottom legibility scrim */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 48%, rgba(10,13,19,0.55) 72%, rgba(10,13,19,0.95) 100%)',
                  }}
                />

                {/* Caption adapts cleanly between collapsed strip and expanded poster */}
                <div
                  className="absolute inset-x-0 bottom-0 p-4 lg:p-5"
                  style={{
                    transform: isActive ? 'translate3d(0, 0, 0)' : 'translate3d(0, 4px, 0)',
                    transition: 'transform 0.6s var(--ease-expo-out)',
                  }}
                >
                  <div
                    className={`font-display truncate font-semibold text-[#ffffff] transition-all duration-500 ${
                      isActive ? 'text-2xl lg:text-3xl' : 'text-lg lg:text-xl'
                    }`}
                  >
                    {locale === 'zh' ? char.zhName : char.enName}
                  </div>
                  <div
                    className={`mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#dce4f2] transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-85'
                    }`}
                  >
                    <span className="truncate">{locale === 'zh' ? char.enName : char.zhName}</span>
                    {isActive && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{char.game[locale]}</span>
                      </>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile / Portrait Featured Portrait + 5 Thumbnails */}
        <div className="reveal-item mt-8 space-y-4 md:hidden">
          <div
            className="relative h-[420px] overflow-hidden rounded-2xl border"
            style={{
              borderColor: 'var(--line)',
              backgroundColor: activeChar.isCutout ? '#121824' : '#0b0e15',
            }}
          >
            <img
              key={activeChar.id}
              src={activeChar.image}
              alt={`${activeChar.zhName} ${activeChar.enName}`}
              decoding="async"
              className={
                activeChar.isCutout
                  ? 'h-full w-full object-contain object-top pt-3'
                  : 'h-full w-full object-cover'
              }
              style={{ objectPosition: activeChar.objectPosition }}
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, transparent 52%, rgba(10,13,19,0.92) 100%)',
              }}
            />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <div className="font-display text-3xl font-semibold text-[#ffffff]">
                {locale === 'zh' ? activeChar.zhName : activeChar.enName}
              </div>
              <div className="mt-1 text-xs text-[#dce4f2]">
                {locale === 'zh' ? activeChar.enName : activeChar.zhName} · {activeChar.game[locale]}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {CHARACTERS.map((char) => {
              const isActive = char.id === activeId;
              return (
                <button
                  key={char.id}
                  type="button"
                  onClick={() => setActiveId(char.id)}
                  aria-pressed={isActive}
                  className="spring-btn relative aspect-[3/4] overflow-hidden rounded-xl border"
                  style={{
                    borderColor: isActive ? 'var(--accent)' : 'var(--line)',
                    backgroundColor: char.isCutout ? '#121824' : '#0b0e15',
                  }}
                >
                  <img
                    src={char.image}
                    alt={char.zhName}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: char.objectPosition }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
