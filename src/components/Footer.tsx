import { SITE_CONFIG } from '../data/siteContent';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-hairline)]">
      <div className="site-container flex flex-col items-center justify-between gap-4 py-7 text-center text-sm text-[var(--text-muted)] sm:flex-row sm:text-left">
        <div className="font-mono-tabular flex items-center gap-2 text-[13px]">
          <span className="font-[var(--font-body)] font-semibold text-[var(--text-primary)]">
            Wex.Metod
          </span>
          <span aria-hidden="true">·</span>
          <span>{SITE_CONFIG.version}</span>
        </div>
        <nav className="flex items-center gap-6" aria-label="Ссылки">
          <a
            href={SITE_CONFIG.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-muted)] no-underline transition-colors hover:text-[var(--text-primary)]"
          >
            Telegram-канал
          </a>
          <a
            href={SITE_CONFIG.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-muted)] no-underline transition-colors hover:text-[var(--text-primary)]"
          >
            Поддержка
          </a>
        </nav>
      </div>
    </footer>
  );
}
