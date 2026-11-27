import { Check } from 'lucide-react';

interface ToastHudProps {
  message: string | null;
}

export function ToastHud({ message }: ToastHudProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 transition-all duration-300"
      style={{
        opacity: message ? 1 : 0,
        transform: message ? 'translate(-50%, 0)' : 'translate(-50%, 14px)',
      }}
    >
      {message && (
        <div
          className="font-mono-tech flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs tracking-wider shadow-2xl"
          style={{
            background: 'var(--surface-strong)',
            borderColor: 'var(--gold)',
            color: 'var(--ink)',
            backdropFilter: 'blur(14px)',
          }}
        >
          <span
            className="flex h-4 w-4 items-center justify-center rounded-full"
            style={{ backgroundColor: 'var(--gold)', color: 'var(--bg)' }}
          >
            <Check className="h-3 w-3" />
          </span>
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}
