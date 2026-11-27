import { Check } from 'lucide-react';

interface ToastHudProps {
  message: string | null;
}

export function ToastHud({ message }: ToastHudProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2"
      style={{
        opacity: message ? 1 : 0,
        transform: message ? 'translate(-50%, 0) scale(1)' : 'translate(-50%, 16px) scale(0.94)',
        transition: 'opacity 0.25s ease, transform 0.45s var(--ease-expo-out)',
      }}
    >
      {message && (
        <div
          className="font-mono-tech flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-medium shadow-xl"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--accent)',
            color: 'var(--ink)',
          }}
        >
          <span
            className="flex h-4 w-4 items-center justify-center rounded-full"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            <Check className="h-3 w-3" />
          </span>
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}
