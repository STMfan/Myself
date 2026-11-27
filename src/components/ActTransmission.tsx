import { ArrowUp, ArrowUpRight, Copy, Mail, MessageSquare, Tv, Code2 } from 'lucide-react';
import { LINKS, PROFILE_COPY, type Locale } from '../data/profile';

interface ActTransmissionProps {
  locale: Locale;
  onCopy: (text: string, label: string) => void;
  onBackToTop: () => void;
}

export function ActTransmission({ locale, onCopy, onBackToTop }: ActTransmissionProps) {
  const { transmission, slogan } = PROFILE_COPY;
  const isZh = locale === 'zh';

  const channels = [
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/STMfan',
      note: isZh ? '代码仓库与开源协作' : 'Repositories & Open Source',
      href: LINKS.github,
      icon: Code2,
      accent: 'var(--gold)',
    },
    {
      id: 'bilibili',
      label: 'Bilibili',
      value: 'UID 625979245',
      note: isZh ? '动态空间与收藏歌单' : 'Space & Curated Playlist',
      href: LINKS.bilibili,
      icon: Tv,
      accent: 'var(--cyan)',
    },
    {
      id: 'email',
      label: isZh ? '电子邮箱 / Email' : 'Email',
      value: LINKS.email,
      note: isZh ? '正式委托咨询与长信往来' : 'Commission Inquiries & Direct Mail',
      href: LINKS.mailto,
      copyValue: LINKS.email,
      icon: Mail,
      accent: 'var(--gold)',
    },
    {
      id: 'qq',
      label: 'QQ',
      value: LINKS.qq,
      note: isZh ? '日常交流 · 委托速联 · 游戏扩列' : 'Direct Chat · Fast Commission Inquiry',
      copyValue: LINKS.qq,
      icon: MessageSquare,
      accent: 'var(--cyan)',
    },
  ];

  return (
    <footer
      id="act-transmission"
      className="relative z-20 mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-10 sm:pt-32 lg:px-16"
    >
      <div className="meridian-divider mb-16" />

      <div className="sda-reveal mx-auto max-w-3xl text-center">
        <p className="font-mono-tech mb-4 text-xs tracking-[0.24em]" style={{ color: 'var(--gold)' }}>
          {transmission.eyebrow[locale]}
        </p>
        <h2
          className="font-display font-medium leading-[1.1]"
          style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}
        >
          {transmission.title[locale]}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
          {transmission.subtitle[locale]}
        </p>
      </div>

      {/* 4 Communication Beacons */}
      <div className="sda-reveal mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {channels.map((ch) => {
          const Icon = ch.icon;
          return (
            <div
              key={ch.id}
              className="observatory-card corner-ticks flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl border"
                    style={{ borderColor: 'var(--line)', color: ch.accent }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-[0.2em]" style={{ color: 'var(--ink-faint)' }}>
                    SIGNAL
                  </span>
                </div>

                <div className="mt-5 font-mono-tech text-xs uppercase tracking-[0.16em]" style={{ color: 'var(--ink-muted)' }}>
                  {ch.label}
                </div>
                <div className="mt-1 break-all font-mono-tech text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                  {ch.value}
                </div>
                <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink-faint)' }}>
                  {ch.note}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t pt-4" style={{ borderColor: 'var(--line)' }}>
                {ch.href && (
                  <a
                    href={ch.href}
                    target={ch.href.startsWith('http') ? '_blank' : undefined}
                    rel={ch.href.startsWith('http') ? 'noreferrer' : undefined}
                    data-cursor="OPEN"
                    className="font-mono-tech inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-medium transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
                    style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                  >
                    <span>{transmission.openLabel[locale]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                {ch.copyValue && (
                  <button
                    type="button"
                    onClick={() => onCopy(ch.copyValue!, ch.label)}
                    data-cursor="COPY"
                    className="font-mono-tech inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-medium transition-colors hover:border-[var(--cyan)] hover:text-[var(--cyan)]"
                    style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>{transmission.copyLabel[locale]}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Closing Monumental Seal & Colophon */}
      <div
        className="mt-16 flex flex-col items-center justify-between gap-6 border-t pt-10 text-center sm:flex-row sm:text-left"
        style={{ borderColor: 'var(--line)' }}
      >
        <div>
          <div className="font-display text-2xl font-medium">
            {slogan[locale]}
          </div>
          <p className="font-mono-tech mt-1.5 text-[11px] tracking-wider" style={{ color: 'var(--ink-faint)' }}>
            {transmission.colophon[locale]}
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToTop}
          data-cursor="TOP"
          className="font-mono-tech inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs tracking-wider transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
          style={{ borderColor: 'var(--line-strong)', background: 'var(--surface)' }}
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>{transmission.backToTop[locale]}</span>
        </button>
      </div>
    </footer>
  );
}
