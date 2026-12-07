import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, SITE_CONFIG } from '../data/siteContent';
import { MotionReveal } from './MotionReveal';

export function FaqSection() {
  return (
    <section
      className="pt-[76px] md:pt-[104px]"
      id="faq"
      aria-labelledby="faq-title"
    >
      <div className="site-container">
        <div className="max-w-[780px]">
          <MotionReveal delay={0.03} y={18} blur={10}>
            <h2
              id="faq-title"
              className="mb-6 text-[clamp(1.65rem,2.9vw,2.45rem)] text-[var(--text-primary)]"
            >
              Частые вопросы
            </h2>
          </MotionReveal>

          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => (
              <MotionReveal
                key={item.question}
                delay={0.06 + idx * 0.06}
                y={14}
                blur={8}
                duration={0.58}
              >
                <details open={item.defaultOpen}>
                  <summary className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-5 py-5 text-[17px] font-medium text-[var(--text-primary)]">
                    <span>{item.question}</span>
                    <span
                      className="faq-chevron grid h-8 w-8 shrink-0 place-items-center rounded-[var(--radius-sm)] border border-[var(--border-hairline)] text-[var(--text-muted)] transition-[transform,border-color,background-color,color] duration-200"
                      aria-hidden="true"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </summary>
                  <p className="max-w-[64ch] pt-0 pr-10 pb-5 text-[15px] leading-[1.65] text-[var(--text-muted)]">
                    {item.answer}
                    {item.hasTelegramLink && (
                      <>
                        {' '}
                        <a
                          href={SITE_CONFIG.telegramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--accent-hover)] underline underline-offset-4"
                        >
                          Открыть Telegram
                        </a>
                      </>
                    )}
                  </p>
                </details>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
