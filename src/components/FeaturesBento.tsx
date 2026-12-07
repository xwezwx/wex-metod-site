import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';
import { MotionReveal } from './MotionReveal';

export function FeaturesBento() {
  return (
    <section
      className="pt-[76px] md:pt-[104px]"
      id="features"
      aria-labelledby="features-title"
    >
      <div className="site-container">
        <MotionReveal delay={0.03} y={18} blur={10}>
          <h2
            id="features-title"
            className="max-w-[600px] text-[clamp(1.65rem,2.9vw,2.45rem)] text-[var(--text-primary)]"
          >
            Сделано под реальный рабочий процесс
          </h2>
        </MotionReveal>

        <div className="mt-8 grid grid-cols-12 gap-4">
          <MotionReveal
            as="article"
            delay={0.05}
            y={22}
            blur={12}
            scale={0.985}
            className="col-span-12 flex flex-col justify-between gap-6 rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 transition-colors duration-200 hover:border-[var(--border-strong)] lg:col-span-7"
          >
            <div>
              <div className="font-mono-tabular text-[12.5px] text-[var(--text-dim)]">
                Приватность и контроль
              </div>
              <h3 className="mt-2 text-[22px] text-[var(--text-primary)]">
                Файлы не покидают твой компьютер
              </h3>
              <p className="mt-2.5 max-w-[50ch] text-[15px] leading-[1.6] text-[var(--text-muted)]">
                Видео обрабатывается полностью локально. Никакой отправки исходников на сторонние
                сервисы, водяных знаков или лимитов на количество рендеров.
              </p>
            </div>
            <div className="font-mono-tabular flex flex-wrap items-center gap-x-3.5 gap-y-1.5 border-t border-[var(--border-hairline)] pt-4 text-[13px] text-[var(--text-muted)]">
              <span>Без аккаунта</span>
              <span aria-hidden="true">·</span>
              <span>Сохранение рядом с исходником</span>
              <span aria-hidden="true">·</span>
              <span>Без водяных знаков</span>
            </div>
          </MotionReveal>

          <MotionReveal
            as="article"
            delay={0.12}
            y={22}
            blur={12}
            scale={0.985}
            className="col-span-12 flex flex-col justify-between gap-6 rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 transition-colors duration-200 hover:border-[var(--border-strong)] lg:col-span-5"
          >
            <div>
              <div className="font-mono-tabular text-[12.5px] text-[var(--text-dim)]">
                Ресурсы ПК
              </div>
              <h3 className="mt-2 text-[22px] text-[var(--text-primary)]">
                Процессор или видеокарта
              </h3>
              <p className="mt-2.5 max-w-[50ch] text-[15px] leading-[1.6] text-[var(--text-muted)]">
                Кодирование через процессор (CPU) даёт лучшую чёткость на выходе, а видеокарты AMD,
                NVIDIA и Intel ускоряют рендер, когда важна скорость.
              </p>
            </div>
            <div className="font-mono-tabular border-t border-[var(--border-hairline)] pt-4 text-[13px] text-[var(--text-muted)]">
              CPU · AMD · NVIDIA · AMD/Intel
            </div>
          </MotionReveal>

          <MotionReveal
            as="article"
            delay={0.16}
            y={22}
            blur={12}
            scale={0.985}
            className="col-span-12 flex flex-col justify-between gap-6 rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 transition-colors duration-200 hover:border-[var(--border-strong)] lg:col-span-5"
          >
            <div>
              <div className="font-mono-tabular text-[12.5px] text-[var(--text-dim)]">
                Портативность
              </div>
              <h3 className="mt-2 text-[22px] text-[var(--text-primary)]">
                Один файл без установки
              </h3>
              <p className="mt-2.5 max-w-[50ch] text-[15px] leading-[1.6] text-[var(--text-muted)]">
                Всё необходимое собрано внутри Wex.Metod.exe. Не нужно отдельно искать дополнительные
                пакеты или ковыряться в командной строке.
              </p>
            </div>
            <div className="font-mono-tabular border-t border-[var(--border-hairline)] pt-4 text-[13px] text-[var(--text-muted)]">
              Быстрая подготовка под TikTok Studio
            </div>
          </MotionReveal>

          <MotionReveal
            as="article"
            delay={0.22}
            y={22}
            blur={12}
            scale={0.985}
            className="col-span-12 flex flex-col justify-between gap-6 rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 transition-colors duration-200 hover:border-[var(--border-strong)] lg:col-span-7"
          >
            <div>
              <div className="font-mono-tabular text-[12.5px] text-[var(--text-dim)]">
                Сообщество и обновления
              </div>
              <h3 className="mt-2 text-[22px] text-[var(--text-primary)]">
                Свежие сборки и поддержка в Telegram
              </h3>
              <p className="mt-2.5 max-w-[50ch] text-[15px] leading-[1.6] text-[var(--text-muted)]">
                Когда TikTok меняет требования к загрузке, обновления и проверенные пресеты сразу
                выходят в канале. Там же можно задать вопрос и скинуть баг-репорт.
              </p>
            </div>
            <div className="font-mono-tabular flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4 text-[13px] text-[var(--text-muted)]">
              <span>{SITE_CONFIG.telegramHandle}</span>
              <a
                href={SITE_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-[var(--font-body)] text-[14px] font-medium text-[var(--text-primary)] no-underline transition-colors hover:text-[var(--accent-hover)]"
              >
                <span>Открыть Telegram</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
