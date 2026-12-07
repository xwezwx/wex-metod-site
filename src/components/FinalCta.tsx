import { Download } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';
import { MotionReveal } from './MotionReveal';

interface FinalCtaProps {
  isMobileDevice: boolean;
  onDownloadClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function FinalCta({ isMobileDevice, onDownloadClick }: FinalCtaProps) {
  return (
    <section
      className="pt-[76px] pb-20 md:pt-[104px]"
      id="download"
      aria-labelledby="final-title"
    >
      <div className="site-container">
        <MotionReveal delay={0.05} y={20} blur={12} scale={0.985}>
          <div className="flex flex-col items-start justify-between gap-8 rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 transition-colors duration-200 hover:border-[var(--border-strong)] lg:flex-row lg:items-center lg:p-12">
            <div>
              <h2
                id="final-title"
                className="text-[clamp(1.65rem,2.9vw,2.45rem)] text-[var(--text-primary)]"
              >
                Проверь на своём следующем эдите
              </h2>
              <p className="mt-3 max-w-[48ch] text-[15.5px] text-[var(--text-muted)]">
                Скачай Wex.Metod {SITE_CONFIG.version} для Windows и сравни готовую публикацию в
                TikTok Studio.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.downloadUrl}
                download="Wex.Metod.exe"
                onClick={onDownloadClick}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--accent-primary)] px-6 py-3 text-[15px] font-semibold whitespace-nowrap text-white no-underline transition-[background-color,transform] duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {isMobileDevice ? 'Отправить ссылку на компьютер' : 'Скачать для Windows'}
                </span>
              </a>
              <a
                href={SITE_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-white/[0.04] px-6 py-3 text-[15px] font-semibold whitespace-nowrap text-[var(--text-primary)] no-underline transition-[background-color,border-color,transform] duration-150 hover:border-[var(--border-interactive)] hover:bg-white/[0.08] active:scale-[0.98]"
              >
                <span>Telegram-канал</span>
              </a>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
