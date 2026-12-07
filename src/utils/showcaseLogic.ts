export type ResolutionOption = '1080p' | '1440p' | '4K';
export type FpsOption = 'Ориг' | '60 FPS' | '120 FPS';
export type EncoderId = 'cpu' | 'amd' | 'nvidia' | 'amd_intel';
export type ShowcaseTabId = 'window' | 'queue' | 'settings';

export const MIN_BITRATE_MBPS = 15;
export const MAX_BITRATE_MBPS = 200;
export const COMPARE_MIN_PCT = 12;
export const COMPARE_MAX_PCT = 88;
export const STAGE_BASE_WIDTH = 900;

export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function clampComparePosition(pct: number): number {
  return Number(clamp(pct, COMPARE_MIN_PCT, COMPARE_MAX_PCT).toFixed(1));
}

export function getBitratePercentage(mbps: number): number {
  const clamped = clamp(mbps, MIN_BITRATE_MBPS, MAX_BITRATE_MBPS);
  return Math.round(((clamped - MIN_BITRATE_MBPS) / (MAX_BITRATE_MBPS - MIN_BITRATE_MBPS)) * 100);
}

export function shouldShowUpscaleWarning(
  sourceResolution: ResolutionOption,
  targetResolution: ResolutionOption
): boolean {
  const rank: Record<ResolutionOption, number> = {
    '1080p': 1,
    '1440p': 2,
    '4K': 3,
  };
  return rank[targetResolution] > rank[sourceResolution];
}

export function computeStageScale(containerWidth: number, baseWidth = STAGE_BASE_WIDTH): number {
  if (containerWidth <= 0 || baseWidth <= 0) return 1;
  return containerWidth / baseWidth;
}

export function computeScrollProgress(
  scrollY: number,
  scrollHeight: number,
  innerHeight: number
): number {
  const maxScroll = scrollHeight - innerHeight;
  if (maxScroll <= 0) return 0;
  return Number(clamp(scrollY / maxScroll, 0, 1).toFixed(4));
}

export function getActiveNavSectionId(
  sectionRects: Array<{ id: string; top: number }>,
  scrollY: number,
  viewportHeight: number
): string | null {
  if (scrollY < 220) return null;
  const threshold = viewportHeight * 0.42;
  let activeId: string | null = sectionRects[0]?.id ?? null;
  for (const sec of sectionRects) {
    if (sec.top < threshold) {
      activeId = sec.id;
    }
  }
  return activeId;
}

export function estimateOutputSizeMb(
  durationSec: number,
  bitrateMbps: number
): string {
  const safeDuration = Math.max(1, durationSec);
  const safeBitrate = clamp(bitrateMbps, MIN_BITRATE_MBPS, MAX_BITRATE_MBPS);
  const mb = (safeDuration * safeBitrate) / 8;
  return `${mb.toFixed(1)} МБ`;
}

export function isExternalDownloadUrl(url: string): boolean {
  return /^https?:\/\//i.test(url.trim());
}
