import { useEffect, useRef, useState } from 'react';
import {
  BarChart2,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Folder,
  HelpCircle,
  Minus,
  Monitor,
  RotateCcw,
  Upload,
  X,
  Zap,
} from 'lucide-react';
import { ENCODER_OPTIONS, SITE_CONFIG } from '../data/siteContent';
import {
  computeStageScale,
  getBitratePercentage,
  MAX_BITRATE_MBPS,
  MIN_BITRATE_MBPS,
  type EncoderId,
  type FpsOption,
  type ResolutionOption,
} from '../utils/showcaseLogic';

const RESOLUTIONS: ResolutionOption[] = ['1080p', '1440p', '4K'];
const FPS_OPTIONS: FpsOption[] = ['Ориг', '60 FPS', '120 FPS'];

export function ShowcaseStage() {
  const [resolution, setResolution] = useState<ResolutionOption>('4K');
  const [fps, setFps] = useState<FpsOption>('120 FPS');
  const [bitrate, setBitrate] = useState<number>(35);
  const [encoder, setEncoder] = useState<EncoderId>('amd');
  const [encoderMenuOpen, setEncoderMenuOpen] = useState(false);
  const [outputFolder, setOutputFolder] = useState('Рядом с исходником');
  const [sampleLoaded, setSampleLoaded] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [stageScale, setStageScale] = useState(1);

  const canvasHostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const updateScale = () => {
      setStageScale(computeStageScale(host.clientWidth));
    };

    updateScale();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateScale);
      ro.observe(host);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const handleReset = () => {
    setResolution('4K');
    setFps('120 FPS');
    setBitrate(35);
    setEncoder('amd');
    setOutputFolder('Рядом с исходником');
    setSampleLoaded(false);
    setEncoderMenuOpen(false);
    setHelpOpen(false);
  };

  const toggleOutputFolder = () => {
    setOutputFolder((prev) =>
      prev === 'Рядом с исходником' ? 'C:\\Videos\\TikTok' : 'Рядом с исходником'
    );
  };

  const bitratePct = getBitratePercentage(bitrate);
  const selectedEncoder =
    ENCODER_OPTIONS.find((opt) => opt.id === encoder) ?? ENCODER_OPTIONS[0];

  return (
    <div className="site-container pt-2" id="showcase">
      <div className="mb-3.5 flex items-center justify-between gap-4">
        <span className="text-[13px] font-medium text-[var(--text-muted)]">
          Интерфейс программы Wex.Metod
        </span>
        <span className="hidden text-[12.5px] text-[var(--text-dim)] sm:inline">
          Нажми на любой параметр, чтобы проверить в превью
        </span>
      </div>

      <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[#080507] shadow-[0_32px_90px_-36px_rgba(225,29,72,0.28)]">
        <div
          ref={canvasHostRef}
          data-testid="showcase-canvas"
          className="relative aspect-[900/580] w-full overflow-hidden bg-[#080507] select-none"
        >
          <div
            className="relative top-0 left-0 flex h-[580px] w-[900px] origin-top-left flex-col overflow-hidden bg-[#080507] text-[var(--text-primary)]"
            style={{ transform: `scale(${stageScale})` }}
          >
            {/* Subtle crimson ambient glow + constellation lines matching the app UI */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
              viewBox="0 0 900 580"
              fill="none"
            >
              <defs>
                <radialGradient id="appGlowTop" cx="24%" cy="10%" r="55%">
                  <stop offset="0%" stopColor="#e11d48" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#080507" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="appGlowBot" cx="72%" cy="94%" r="52%">
                  <stop offset="0%" stopColor="#be123c" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#080507" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="900" height="580" fill="url(#appGlowTop)" />
              <rect width="900" height="580" fill="url(#appGlowBot)" />
              <g stroke="#fb4d6d" strokeOpacity="0.09" strokeWidth="1">
                <line x1="250" y1="88" x2="368" y2="112" />
                <line x1="368" y1="112" x2="640" y2="62" />
                <line x1="640" y1="62" x2="875" y2="146" />
                <line x1="368" y1="112" x2="540" y2="215" />
                <line x1="875" y1="146" x2="810" y2="335" />
                <line x1="810" y1="335" x2="880" y2="495" />
                <line x1="15" y1="220" x2="120" y2="340" />
                <line x1="120" y1="340" x2="290" y2="480" />
              </g>
              <g fill="#fb4d6d" fillOpacity="0.45">
                <circle cx="250" cy="88" r="2" />
                <circle cx="368" cy="112" r="2.2" />
                <circle cx="640" cy="62" r="2" />
                <circle cx="875" cy="146" r="2.2" />
                <circle cx="810" cy="335" r="2" />
                <circle cx="880" cy="495" r="2" />
                <circle cx="120" cy="340" r="1.8" />
              </g>
            </svg>

            {/* Title bar matching screenshot 3 */}
            <div className="relative z-10 flex h-[48px] items-center justify-between px-5">
              <div className="flex items-center gap-2.5 text-[14px] font-bold tracking-[-0.01em] text-white">
                <img
                  src={SITE_CONFIG.logoSrc}
                  alt="Логотип Wex.Metod"
                  width={22}
                  height={22}
                  referrerPolicy="no-referrer"
                  className="rounded-md object-contain"
                />
                <span>Wex.Metod</span>
              </div>

              <div className="flex items-center gap-3.5 text-white/60">
                <button
                  type="button"
                  onClick={() => setHelpOpen((prev) => !prev)}
                  aria-label="Справка по параметрам"
                  className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/10 hover:text-white"
                >
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 items-center justify-center"
                >
                  <Minus className="h-3.5 w-3.5" />
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Сбросить настройки превью"
                  className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Body: Left control sidebar + Right dropzone */}
            <div className="relative z-10 flex min-h-0 flex-1 gap-4 px-5 pt-2 pb-5">
              {/* Left Sidebar */}
              <aside className="relative flex w-[320px] shrink-0 flex-col gap-3.5 overflow-visible rounded-2xl border border-rose-500/20 bg-[#13090d]/90 p-4 shadow-[inset_0_1px_0_rgba(251,77,109,0.28),0_20px_50px_-20px_rgba(0,0,0,0.85)]">
                {/* Разрешение */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] text-[var(--text-muted)] uppercase">
                    <Monitor className="h-3.5 w-3.5 text-[#fb4d6d]" aria-hidden="true" />
                    <span>Разрешение</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 rounded-xl border border-white/[0.08] bg-black/45 p-1">
                    {RESOLUTIONS.map((opt) => {
                      const active = resolution === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setResolution(opt)}
                          className={`cursor-pointer rounded-lg py-1.5 text-center text-[12px] font-semibold whitespace-nowrap transition-all duration-150 ${
                            active
                              ? 'border border-[#fb4d6d]/65 bg-gradient-to-b from-[#5d1226]/90 to-[#390a17]/90 text-white shadow-[0_0_14px_rgba(225,29,72,0.3)]'
                              : 'border border-transparent text-[var(--text-muted)] hover:text-white'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Частота кадров */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] text-[var(--text-muted)] uppercase">
                    <Zap className="h-3.5 w-3.5 text-[#fb4d6d]" aria-hidden="true" />
                    <span>Частота кадров</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 rounded-xl border border-white/[0.08] bg-black/45 p-1">
                    {FPS_OPTIONS.map((opt) => {
                      const active = fps === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setFps(opt)}
                          className={`cursor-pointer rounded-lg py-1.5 text-center text-[12px] font-semibold whitespace-nowrap transition-all duration-150 ${
                            active
                              ? 'border border-[#fb4d6d]/65 bg-gradient-to-b from-[#5d1226]/90 to-[#390a17]/90 text-white shadow-[0_0_14px_rgba(225,29,72,0.3)]'
                              : 'border border-transparent text-[var(--text-muted)] hover:text-white'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Битрейт */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="preview-bitrate-main"
                      className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] text-[var(--text-muted)] uppercase"
                    >
                      <BarChart2 className="h-3.5 w-3.5 text-[#fb4d6d]" aria-hidden="true" />
                      <span>Битрейт</span>
                    </label>
                    <span className="font-mono-tabular rounded-lg border border-[#fb4d6d]/45 bg-[#460d1c]/55 px-2.5 py-0.5 text-[11.5px] font-semibold text-white">
                      {bitrate} Мбит/с
                    </span>
                  </div>
                  <div className="relative flex h-5 items-center">
                    <div className="relative h-1.5 w-full rounded-full bg-white/[0.1]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#e11d48] to-[#fb4d6d]"
                        style={{ width: `${bitratePct}%` }}
                      />
                      <div
                        className="absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 border-white bg-[#fb4d6d] shadow-[0_0_10px_rgba(251,77,109,0.85)]"
                        style={{ left: `calc(${bitratePct}% - 8px)` }}
                      />
                    </div>
                    <input
                      id="preview-bitrate-main"
                      type="range"
                      min={MIN_BITRATE_MBPS}
                      max={MAX_BITRATE_MBPS}
                      step={5}
                      value={bitrate}
                      onChange={(e) => setBitrate(Number(e.target.value))}
                      aria-label="Битрейт в мегабитах в секунду"
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                  </div>
                  <div className="font-mono-tabular flex justify-between text-[10.5px] text-[var(--text-dim)]">
                    <span>15</span>
                    <span>50</span>
                    <span>100</span>
                    <span>200</span>
                  </div>
                </div>

                {/* Кодировщик */}
                <div className="relative flex flex-col gap-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] text-[var(--text-muted)] uppercase">
                    <Cpu className="h-3.5 w-3.5 text-[#fb4d6d]" aria-hidden="true" />
                    <span>Кодировщик</span>
                  </div>
                  <button
                    type="button"
                    aria-expanded={encoderMenuOpen}
                    onClick={() => setEncoderMenuOpen((prev) => !prev)}
                    className="flex cursor-pointer items-center justify-between rounded-xl border border-white/[0.1] bg-black/45 px-3.5 py-2 text-left text-[12.5px] font-medium text-white transition-colors hover:border-[#fb4d6d]/40"
                  >
                    <span className="truncate">{selectedEncoder.name}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 shrink-0 text-[#fb4d6d] transition-transform duration-150 ${
                        encoderMenuOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {encoderMenuOpen && (
                    <div className="absolute top-full right-0 left-0 z-30 mt-1 flex flex-col gap-0.5 rounded-xl border border-[#fb4d6d]/30 bg-[#170b10] p-1 shadow-2xl">
                      {ENCODER_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setEncoder(opt.id);
                            setEncoderMenuOpen(false);
                          }}
                          className={`cursor-pointer rounded-lg px-3 py-1.5 text-left text-[12px] font-medium transition-colors ${
                            encoder === opt.id
                              ? 'bg-[#e11d48]/25 text-white'
                              : 'text-[var(--text-secondary)] hover:bg-white/[0.06] hover:text-white'
                          }`}
                        >
                          {opt.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Папка вывода */}
                <div className="mt-auto flex flex-col gap-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] text-[var(--text-muted)] uppercase">
                    <Folder className="h-3.5 w-3.5 text-[#fb4d6d]" aria-hidden="true" />
                    <span>Папка вывода</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="min-w-0 flex-1 truncate rounded-xl border border-white/[0.08] bg-black/45 px-3 py-2 text-[12px] text-[var(--text-secondary)]">
                      {outputFolder}
                    </div>
                    <button
                      type="button"
                      onClick={toggleOutputFolder}
                      aria-label="Сменить папку вывода"
                      className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-white/[0.1] bg-black/45 text-[var(--text-secondary)] transition-colors hover:border-[#fb4d6d]/40 hover:text-white"
                    >
                      <Folder className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      aria-label="Сбросить папку и параметры"
                      className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-white/[0.1] bg-black/45 text-[var(--text-secondary)] transition-colors hover:border-[#fb4d6d]/40 hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </aside>

              {/* Right Dropzone */}
              <div className="relative flex flex-1 flex-col items-center justify-center rounded-2xl border border-rose-500/20 bg-gradient-to-b from-[#13080c] via-[#0d0609] to-[#1b0910] p-8 text-center">
                {/* 4 corner bracket reticles */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 left-3.5 h-3.5 w-3.5 border-t border-l border-rose-400/25"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 right-3.5 h-3.5 w-3.5 border-t border-r border-rose-400/25"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3.5 left-3.5 h-3.5 w-3.5 border-b border-l border-rose-400/25"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3.5 bottom-3.5 h-3.5 w-3.5 border-r border-b border-rose-400/25"
                />

                {sampleLoaded ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/45 bg-emerald-500/15 text-[var(--status-success)] shadow-[0_0_32px_rgba(52,211,153,0.2)]">
                      <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <div className="text-[17px] font-bold text-white">
                      edit_preview_final.mp4 готов
                    </div>
                    <div className="font-mono-tabular text-[12.5px] text-[var(--text-secondary)]">
                      {resolution} · {fps} · {bitrate} Мбит/с · {selectedEncoder.name}
                    </div>
                    <div className="text-[12px] text-[var(--text-dim)]">
                      Сохранён: {outputFolder}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSampleLoaded(false)}
                      className="mt-1 cursor-pointer rounded-lg border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-white/[0.12]"
                    >
                      Выбрать другой файл
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    {/* Geometric ringed upload icon matching screenshot 3 */}
                    <div className="relative mb-6 flex h-32 w-32 items-center justify-center">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 128 128"
                        className="pointer-events-none absolute inset-0 h-full w-full"
                        fill="none"
                      >
                        <polygon
                          points="64,6 105,23 122,64 105,105 64,122 23,105 6,64 23,23"
                          stroke="#fb4d6d"
                          strokeOpacity="0.24"
                          strokeWidth="1"
                          strokeDasharray="6 4"
                        />
                        <polygon
                          points="64,14 99,29 114,64 99,99 64,114 29,99 14,64 29,29"
                          stroke="#fb4d6d"
                          strokeOpacity="0.34"
                          strokeWidth="1"
                          transform="rotate(22.5 64 64)"
                        />
                        <circle
                          cx="64"
                          cy="64"
                          r="40"
                          stroke="#fb4d6d"
                          strokeOpacity="0.2"
                          strokeWidth="1"
                        />
                      </svg>
                      <button
                        type="button"
                        onClick={() => setSampleLoaded(true)}
                        aria-label="Выбрать видео для демонстрации"
                        className="relative z-10 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-[#fb4d6d]/65 bg-gradient-to-b from-[#66142a] to-[#340915] text-white shadow-[0_0_28px_rgba(225,29,72,0.45)] transition-transform duration-150 hover:scale-105"
                      >
                        <Upload className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="text-[19px] font-bold tracking-[-0.015em] text-white">
                      Перетащи видео сюда
                    </div>
                    <div className="mt-1.5 text-[13px] text-[var(--text-muted)]">
                      или нажми, чтобы выбрать файлы с диска
                    </div>
                    <div className="font-mono-tabular mt-3.5 text-[11.5px] text-[var(--text-dim)]">
                      MP4 · MOV · MKV · WEBM · и другие
                    </div>
                    <button
                      type="button"
                      onClick={() => setSampleLoaded(true)}
                      className="mt-5 cursor-pointer bg-transparent text-[12px] font-medium text-[var(--text-dim)] transition-colors hover:text-[var(--text-secondary)]"
                    >
                      Выбрать с диска
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* In-app "Как пользоваться Wex.Metod" modal matching screenshots 2 & 3 */}
            {helpOpen && (
              <div
                role="dialog"
                aria-label="Как пользоваться Wex.Metod"
                className="absolute inset-0 z-40 flex items-center justify-center bg-black/75 p-7 backdrop-blur-sm"
                onClick={(e) => {
                  if (e.target === e.currentTarget) setHelpOpen(false);
                }}
              >
                <div className="flex max-h-full w-full max-w-[780px] flex-col overflow-hidden rounded-2xl border border-rose-500/25 bg-[#12080c] shadow-[0_24px_80px_rgba(0,0,0,0.9)]">
                  <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
                    <div className="text-[16px] font-bold text-white">
                      Как пользоваться Wex.Metod
                    </div>
                    <button
                      type="button"
                      onClick={() => setHelpOpen(false)}
                      aria-label="Закрыть инструкцию"
                      className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-rose-500/25 bg-white/[0.04] text-[var(--text-secondary)] transition-colors hover:bg-white/[0.1] hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex flex-col gap-5 overflow-y-auto px-6 py-5 text-left">
                    <div className="grid grid-cols-[26px_minmax(0,1fr)] items-start gap-3.5">
                      <span className="font-mono-tabular grid h-[26px] w-[26px] place-items-center rounded-full border border-[#fb4d6d]/45 bg-[#460d1c]/70 text-[12px] font-semibold text-white">
                        1
                      </span>
                      <div>
                        <div className="text-[13.5px] font-semibold text-white">
                          Добавь видео
                        </div>
                        <p className="mt-1 text-[12.5px] leading-[1.55] text-[var(--text-muted)]">
                          Перетащи файл в окно или нажми «+ Добавить». Можно выбрать несколько
                          файлов — они обработаются по очереди.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-[26px_minmax(0,1fr)] items-start gap-3.5">
                      <span className="font-mono-tabular grid h-[26px] w-[26px] place-items-center rounded-full border border-[#fb4d6d]/45 bg-[#460d1c]/70 text-[12px] font-semibold text-white">
                        2
                      </span>
                      <div>
                        <div className="text-[13.5px] font-semibold text-white">
                          Выбери настройки под исходник
                        </div>
                        <p className="mt-1 text-[12.5px] leading-[1.55] text-[var(--text-muted)]">
                          Ставь настройки не выше параметров исходного файла:
                        </p>
                        <ul className="mt-1.5 space-y-1 text-[12.5px] leading-[1.5] text-[var(--text-muted)]">
                          <li>
                            <strong className="font-semibold text-[var(--text-secondary)]">
                              Разрешение:
                            </strong>{' '}
                            1080p/1440p/4K.
                          </li>
                          <li>
                            <strong className="font-semibold text-[var(--text-secondary)]">
                              FPS:
                            </strong>{' '}
                            «Оригинал» (60 или 120 ставь только если файл изначально такой).
                          </li>
                          <li>
                            <strong className="font-semibold text-[var(--text-secondary)]">
                              Битрейт:
                            </strong>{' '}
                            35 Мбит/с хватит почти всегда; 50+ Мбит/с нужно только если у
                            исходника битрейт не ниже.
                          </li>
                        </ul>
                        <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[var(--text-muted)]">
                          Не выкручивай ползунки на максимум, если исходник слабее — качества это не
                          прибавит, а вес файла вырастет.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-[26px_minmax(0,1fr)] items-start gap-3.5">
                      <span className="font-mono-tabular grid h-[26px] w-[26px] place-items-center rounded-full border border-[#fb4d6d]/45 bg-[#460d1c]/70 text-[12px] font-semibold text-white">
                        3
                      </span>
                      <div>
                        <div className="text-[13.5px] font-semibold text-white">
                          Запусти обработку
                        </div>
                        <p className="mt-1 text-[12.5px] leading-[1.55] text-[var(--text-muted)]">
                          Нажми «Запустить» и дождись завершения. Готовый файл сохранится рядом с
                          исходником или в выбранной папке сохранения.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-[26px_minmax(0,1fr)] items-start gap-3.5">
                      <span className="font-mono-tabular grid h-[26px] w-[26px] place-items-center rounded-full border border-[#fb4d6d]/45 bg-[#460d1c]/70 text-[12px] font-semibold text-white">
                        4
                      </span>
                      <div>
                        <div className="text-[13.5px] font-semibold text-white">
                          Загрузи в TikTok Studio
                        </div>
                        <p className="mt-1 text-[12.5px] leading-[1.55] text-[var(--text-muted)]">
                          Загрузи готовый файл в TikTok Studio и дождись окончания
                          загрузки/обработки. Нажми «Кто может видеть эту публикацию» →{' '}
                          <strong className="font-semibold text-white">Только я</strong>. Дождись
                          проверки, затем опубликуй. После публикации снова дождись обработки и
                          открой видео — проверь качество.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl border border-rose-500/20 bg-rose-950/20 p-4">
                      <div className="text-[13px] font-semibold text-white">Важно</div>
                      <ul className="mt-2 list-disc space-y-1.5 pl-4 text-[12px] leading-[1.55] text-[var(--text-muted)]">
                        <li>
                          Полный обход сжатия TikTok не гарантируется, но на тестах способ стабильно
                          работает.
                        </li>
                        <li>
                          Видеокарта быстрее, но качество может быть чуть хуже, чем при кодировании
                          через процессор (CPU).
                        </li>
                        <li>
                          Если исходник уже 1080p/60 FPS, не ставь 4K/120 FPS — вырастет только вес и
                          время обработки без прироста качества.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
