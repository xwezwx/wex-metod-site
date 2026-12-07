import { useEffect } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';

interface DownloadModalProps {
  open: boolean;
  onClose: () => void;
}

export function DownloadModal({ open, onClose }: DownloadModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="dl-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dl-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="flex w-full max-w-[420px] flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div
              id="dl-modal-title"
              className="text-lg font-semibold text-[var(--text-primary)]"
            >
              Wex.Metod {SITE_CONFIG.version}
            </div>
            <div className="font-mono-tabular mt-0.5 text-[13px] text-[var(--text-muted)]">
              Windows 10 и 11 · 64 бит
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно скачивания"
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-[14.5px] leading-[1.6] text-[var(--text-secondary)]">
          Актуальный файл Wex.Metod.exe и инструкции по загрузке публикуются в нашем
          Telegram-канале.
        </p>

        <a
          href={SITE_CONFIG.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[46px] w-full items-center justify-center rounded-[var(--radius-sm)] bg-[var(--accent-primary)] px-6 py-3 text-[15px] font-semibold whitespace-nowrap text-white no-underline transition-colors hover:bg-[var(--accent-hover)]"
        >
          Скачать через Telegram
        </a>
      </div>
    </div>
  );
}
