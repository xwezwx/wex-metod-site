import { Download } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG, SPEC_ITEMS } from '../data/siteContent';
import { MotionReveal } from './MotionReveal';
import { ShowcaseStage } from './ShowcaseStage';

interface HeroSectionProps {
  isMobileDevice: boolean;
  onDownloadClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function HeroSection({
  isMobileDevice,
  onDownloadClick,
}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();

  const itemAnim = (delay: number, blurPx = 10, yPx = 20, duration = 0.65) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: yPx, filter: `blur(${blurPx}px)` },
          animate: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transitionEnd: { filter: 'none' },
          },
          transition: { duration, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  const wordmarkAnim = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, scale: 0.96, filter: 'blur(14px)' },
        animate: {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          transitionEnd: { filter: 'none' },
        },
        transition: { duration: 0.85, delay: 0.02, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section aria-labelledby="hero-headline">
      <div
        className="relative w-full overflow-hidden bg-[var(--bg-canvas)] pt-28 pb-12 md:pt-36 md:pb-14"
        id="top"
      >
        <div className="site-container relative flex flex-col items-center text-center">
          {/* Giant subtle Wex.Metod wordmark behind hero headline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 z-0 -translate-x-1/2 -translate-y-[62%] select-none"
          >
            <motion.div
              {...wordmarkAnim}
              className="font-display text-[clamp(3.75rem,14.5vw,13.5rem)] font-bold tracking-[-0.04em] whitespace-nowrap text-white/[0.045]"
            >
              Wex.Metod
            </motion.div>
          </div>

          <div className="relative z-10 flex max-w-[780px] flex-col items-center">
            <motion.h1
              id="hero-headline"
              {...itemAnim(0.05, 12, 22, 0.68)}
              className="max-w-[18ch] text-[clamp(2.15rem,4.3vw,3.85rem)] leading-[1.08] text-[var(--text-primary)]"
            >
              Публикуй в TikTok без сжатия и потери деталей
            </motion.h1>

            <motion.p
              {...itemAnim(0.14, 10, 20, 0.65)}
              className="mt-5 max-w-[54ch] text-[clamp(1rem,1.3vw,1.125rem)] leading-[1.6] text-[var(--text-muted)]"
            >
              Wex.Metod подготавливает ролик локально на твоём компьютере так, чтобы TikTok Studio
              загрузил его без повторного сжатия. Бесплатно и без лимитов.
            </motion.p>

            <motion.div
              {...itemAnim(0.22, 8, 18, 0.62)}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              <a
                href={SITE_CONFIG.downloadUrl}
                download="Wex.Metod.exe"
                onClick={onDownloadClick}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 rounded-full bg-[var(--text-primary)] px-7 py-3 text-[15px] font-semibold whitespace-nowrap text-[var(--bg-canvas)] no-underline transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98]"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {isMobileDevice ? 'Отправить ссылку на компьютер' : 'Скачать для Windows'}
                </span>
              </a>
            </motion.div>

            <motion.div
              {...itemAnim(0.28, 6, 14, 0.58)}
              className="font-mono-tabular mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-[13px] text-[var(--text-dim)]"
            >
              {isMobileDevice ? (
                <span>Только для Windows 10 и 11 · Открой ссылку на ПК</span>
              ) : (
                <>
                  <span>Windows 10 и 11 (64-bit)</span>
                  <span aria-hidden="true">·</span>
                  <span>Версия {SITE_CONFIG.version}</span>
                  <span aria-hidden="true">·</span>
                  <span>Один файл без установки</span>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      <MotionReveal delay={0.14} y={24} blur={12} scale={0.985} amount={0.05}>
        <ShowcaseStage />
      </MotionReveal>

      <div className="site-container">
        <div
          className="mt-7 grid grid-cols-1 border-t border-b border-[var(--border-hairline)] sm:grid-cols-2 lg:grid-cols-4"
          aria-label="Ключевые характеристики"
        >
          {SPEC_ITEMS.map((item, idx) => (
            <div
              key={item.label}
              className={`py-4 sm:p-5 ${
                idx < SPEC_ITEMS.length - 1
                  ? 'border-b border-[var(--border-hairline)] lg:border-r lg:border-b-0'
                  : ''
              } ${idx < 2 ? 'sm:border-b lg:border-b-0' : 'sm:border-b-0'} ${
                idx % 2 === 0
                  ? 'sm:border-r sm:border-[var(--border-hairline)]'
                  : 'sm:border-r-0 lg:border-r'
              } ${idx === SPEC_ITEMS.length - 1 ? 'lg:border-r-0' : ''}`}
            >
              <MotionReveal delay={0.05 + idx * 0.06} y={14} blur={8} duration={0.55}>
                <div className="text-[12.5px] text-[var(--text-dim)]">{item.label}</div>
                <div className="font-mono-tabular mt-1 text-[15px] font-medium text-[var(--text-primary)]">
                  {item.value}
                </div>
              </MotionReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
