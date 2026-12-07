import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../data/siteContent';

interface HeaderProps {
  isScrolled: boolean;
  activeSectionId: string | null;
  isMobileDevice: boolean;
  onDownloadClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onAnchorClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}

export function Header({
  isScrolled,
  activeSectionId,
  isMobileDevice,
  onDownloadClick,
  onAnchorClick,
}: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleDrawerLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setDrawerOpen(false);
    onAnchorClick(e, href);
  };

  return (
    <header
      id="topbar"
      className={`fixed top-0 right-0 left-0 z-40 h-16 border-b transition-[background-color,border-color,backdrop-filter] duration-200 ${
        isScrolled
          ? 'border-[var(--border-hairline)] bg-[var(--topbar-bg)] backdrop-blur-md backdrop-saturate-150'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1180px] items-center justify-between gap-8 px-4 md:px-6">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => onAnchorClick(e, '#top')}
          className="font-display shrink-0 text-[15px] font-semibold tracking-[-0.02em] whitespace-nowrap text-[var(--text-primary)] no-underline"
        >
          Wex.Metod
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Навигация">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => onAnchorClick(e, item.href)}
              className={`nav-link ${activeSectionId === item.id ? 'is-active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile burger */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={SITE_CONFIG.downloadUrl}
            download="Wex.Metod.exe"
            onClick={onDownloadClick}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--accent-primary)] px-4 py-2 text-[13.5px] font-semibold whitespace-nowrap text-white no-underline transition-[background-color,transform] duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{isMobileDevice ? 'Ссылка' : 'Скачать'}</span>
          </a>

          <button
            type="button"
            id="topbar-burger"
            aria-label={drawerOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] md:hidden"
          >
            {drawerOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <nav
          id="topbar-drawer"
          aria-label="Мобильное меню"
          className="mx-4 mt-2 flex flex-col gap-0.5 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] p-2 shadow-xl md:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleDrawerLinkClick(e, item.href)}
              className="rounded-[var(--radius-sm)] px-3 py-2.5 text-[14.5px] font-medium text-[var(--text-secondary)] no-underline transition-colors hover:bg-white/[0.04] hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
