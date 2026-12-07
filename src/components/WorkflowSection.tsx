import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { SITE_CONFIG, WORKFLOW_STEPS } from '../data/siteContent';
import { clampComparePosition } from '../utils/showcaseLogic';
import { MotionReveal } from './MotionReveal';

export function WorkflowSection() {
  const [comparePos, setComparePos] = useState(52);
  const [dragging, setDragging] = useState(false);
  const [imageError, setImageError] = useState(false);
  const compareRef = useRef<HTMLDivElement | null>(null);

  const updateFromClientX = (clientX: number) => {
    const el = compareRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setComparePos(clampComparePosition(pct));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) updateFromClientX(e.clientX);
  };

  const handlePointerEnd = () => {
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setComparePos((prev) => clampComparePosition(prev - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setComparePos((prev) => clampComparePosition(prev + 4));
    }
  };

  return (
    <section
      className="pt-[76px] md:pt-[104px]"
      id="how"
      aria-labelledby="how-title"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-stretch gap-9 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <MotionReveal delay={0.04} y={18} blur={10}>
              <h2
                id="how-title"
                className="text-[clamp(1.65rem,2.9vw,2.45rem)] text-[var(--text-primary)]"
              >
                От исходника до чистой ленты
              </h2>
              <p className="mt-3 max-w-[44ch] text-[15.5px] text-[var(--text-muted)]">
                Без сложных монтажных пресетов и потери плавности в динамичных сценах.
              </p>
            </MotionReveal>

            <ol className="mt-8 list-none border-t border-[var(--border-hairline)] p-0">
              {WORKFLOW_STEPS.map((step, idx) => (
                <MotionReveal
                  key={step.index}
                  as="li"
                  delay={0.08 + idx * 0.08}
                  y={16}
                  blur={10}
                  duration={0.6}
                  className="group grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-4 border-b border-[var(--border-hairline)] py-[22px] transition-colors duration-200 hover:border-[var(--border-interactive)]"
                >
                  <span
                    className="font-mono-tabular text-[13px] font-medium text-[var(--text-dim)] transition-colors duration-200 group-hover:text-[var(--accent-hover)]"
                    aria-hidden="true"
                  >
                    {step.index}
                  </span>
                  <div>
                    <h3 className="text-[17px] text-[var(--text-primary)]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[var(--text-muted)]">
                      {step.description}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </ol>
          </div>

          <MotionReveal
            className="flex flex-col lg:col-span-7"
            delay={0.14}
            y={22}
            blur={12}
            scale={0.985}
          >
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--frame-bg)] shadow-[0_28px_80px_-36px_rgba(0,0,0,0.85)]">
              <div
                ref={compareRef}
                role="slider"
                tabIndex={0}
                aria-label="Сравнение качества до и после Wex.Metod"
                aria-valuemin={12}
                aria-valuemax={88}
                aria-valuenow={Math.round(comparePos)}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerEnd}
                onPointerCancel={handlePointerEnd}
                onKeyDown={handleKeyDown}
                className="compare-surface flex-1 focus-visible:ring-2 focus-visible:ring-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-inset"
                style={{ '--pos': `${comparePos}%` } as React.CSSProperties}
              >
                {imageError ? (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_50%_40%,rgba(225,29,72,0.22),#09090b_70%)] p-6 text-center">
                    <Sparkles className="h-7 w-7 text-[var(--accent-hover)]" />
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      Сравнение чёткости кадра до и после Wex.Metod
                    </span>
                  </div>
                ) : (
                  <>
                    <img
                      src={SITE_CONFIG.previewSrc}
                      alt="После Wex.Metod — исходная чёткость"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_58%]"
                    />
                    <div className="compare-before-clip">
                      <img
                        src={SITE_CONFIG.previewSrc}
                        alt="Обычная загрузка в TikTok — потеря деталей"
                        referrerPolicy="no-referrer"
                        className="compare-before-img pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_58%]"
                      />
                    </div>
                  </>
                )}

                <span className="pointer-events-none absolute top-3 left-3 rounded-md bg-black/75 px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
                  Обычная загрузка
                </span>
                <span className="pointer-events-none absolute top-3 right-3 rounded-md bg-black/75 px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]">
                  После Wex.Metod
                </span>

                <div className="compare-bar">
                  <div className="absolute top-1/2 left-0 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[var(--text-primary)] text-[var(--bg-canvas)] shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
                    <div className="flex items-center -space-x-1">
                      <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-[12.5px] text-[var(--text-muted)]">
                <span>
                  Потяни ползунок, чтобы сравнить сжатие TikTok и результат Wex.Metod
                </span>
                <span className="font-mono-tabular">← / →</span>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
