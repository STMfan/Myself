import type { CSSProperties } from 'react';
import { ArrowUp, ArrowUpRight, Copy } from 'lucide-react';
import { ASSETS, COPY, LINKS, type Locale } from '../data/profile';

interface ActContactProps {
  locale: Locale;
  onCopy: (text: string, label: string) => void;
  onBackTop: () => void;
}

export function ActContact({ locale, onCopy, onBackTop }: ActContactProps) {
  const { contact, slogan } = COPY;

  const channels = [
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/STMfan',
      href: LINKS.github,
    },
    {
      id: 'bilibili',
      label: 'Bilibili',
      value: 'space.bilibili.com/625979245',
      href: LINKS.bilibili,
    },
    {
      id: 'email',
      label: 'Email',
      value: LINKS.email,
      href: LINKS.mailto,
      copyValue: LINKS.email,
    },
    {
      id: 'qq',
      label: 'QQ',
      value: LINKS.qq,
      copyValue: LINKS.qq,
    },
  ];

  return (
    <footer
      id="ch-contact"
      className="chapter-section relative z-20 mx-auto max-w-7xl px-5 pb-14 sm:px-10 lg:px-16"
    >
      <div className="border-t pt-12" style={{ borderColor: 'var(--line)' }}>
        {/* Ratio-matched Syzygy Finale Print Plate (preserves top eclipse with headroom & bottom golden water ripples) */}
        <div
          className="reveal-item media-tile mb-10 overflow-hidden rounded-2xl border"
          style={{ borderColor: 'var(--line)' }}
        >
          <div className="relative aspect-[16/9] max-h-[480px] w-full overflow-hidden">
            <img
              src={ASSETS.syzygyFinale}
              alt="Syzygy eclipse over calm water"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, transparent 48%, rgba(10,13,19,0.78) 100%)',
              }}
            />
            <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
              <h2 className="font-display text-section font-medium text-[#ffffff]">
                {contact.heading[locale]}
              </h2>
              <span className="font-display hidden text-lg italic text-[#dce4f2] sm:inline">
                {slogan[locale]}
              </span>
            </div>
          </div>
        </div>

        {/* Clean Typographic Contact Index (Zero cards-in-cards) */}
        <div className="mt-8 divide-y border-y" style={{ borderColor: 'var(--line)' }}>
          {channels.map((ch, idx) => (
            <div
              key={ch.id}
              className="reveal-item flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center"
              style={{ '--stagger': `${idx * 65}ms`, borderColor: 'var(--line)' } as CSSProperties}
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-8">
                <span className="font-mono-tech w-24 text-xs font-medium" style={{ color: 'var(--ink-muted)' }}>
                  {ch.label}
                </span>
                <span className="font-mono-tech break-all text-base font-medium sm:text-lg" style={{ color: 'var(--ink)' }}>
                  {ch.value}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {ch.href && (
                  <a
                    href={ch.href}
                    target={ch.href.startsWith('http') ? '_blank' : undefined}
                    rel={ch.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="spring-btn inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold"
                    style={{
                      borderColor: 'var(--line-strong)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink)',
                    }}
                  >
                    <span>{contact.open[locale]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  </a>
                )}

                {ch.copyValue && (
                  <button
                    type="button"
                    onClick={() => onCopy(ch.copyValue!, ch.label)}
                    className="spring-btn inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold"
                    style={{
                      borderColor: 'var(--line-strong)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink)',
                    }}
                  >
                    <Copy className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    <span>{contact.copy[locale]}</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Closing Colophon */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="font-display text-2xl font-medium">
              {slogan[locale]}
            </div>
            <p className="mt-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
              STMfan · {slogan[locale === 'zh' ? 'en' : 'zh']}
            </p>
          </div>

          <button
            type="button"
            onClick={onBackTop}
            className="spring-btn inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold"
            style={{
              borderColor: 'var(--line-strong)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
            }}
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>{contact.backTop[locale]}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
