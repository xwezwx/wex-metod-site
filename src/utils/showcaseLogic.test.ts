import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  clampComparePosition,
  computeScrollProgress,
  computeStageScale,
  estimateOutputSizeMb,
  getActiveNavSectionId,
  getBitratePercentage,
  isExternalDownloadUrl,
  shouldShowUpscaleWarning,
} from './showcaseLogic';

test('clamp restricts numbers within bounds and handles NaN', () => {
  assert.equal(clamp(50, 12, 88), 50);
  assert.equal(clamp(2, 12, 88), 12);
  assert.equal(clamp(99, 12, 88), 88);
  assert.equal(clamp(Number.NaN, 12, 88), 12);
});

test('clampComparePosition enforces slider bounds [12, 88]', () => {
  assert.equal(clampComparePosition(52.34), 52.3);
  assert.equal(clampComparePosition(0), 12);
  assert.equal(clampComparePosition(100), 88);
});

test('getBitratePercentage maps 15..200 Mbps to 0..100%', () => {
  assert.equal(getBitratePercentage(15), 0);
  assert.equal(getBitratePercentage(200), 100);
  assert.equal(getBitratePercentage(35), 11);
  assert.equal(getBitratePercentage(65), 27);
});

test('shouldShowUpscaleWarning flags upscaling beyond source resolution', () => {
  assert.equal(shouldShowUpscaleWarning('1080p', '1080p'), false);
  assert.equal(shouldShowUpscaleWarning('1080p', '1440p'), true);
  assert.equal(shouldShowUpscaleWarning('1080p', '4K'), true);
  assert.equal(shouldShowUpscaleWarning('4K', '1440p'), false);
});

test('computeStageScale returns proportional scale for responsive canvas', () => {
  assert.equal(computeStageScale(900), 1);
  assert.equal(computeStageScale(450), 0.5);
  assert.equal(computeStageScale(0), 1);
});

test('computeScrollProgress returns normalized [0, 1] scroll ratio', () => {
  assert.equal(computeScrollProgress(0, 3000, 900), 0);
  assert.equal(computeStageScale(900), 1);
  assert.equal(computeScrollProgress(1050, 3000, 900), 0.5);
  assert.equal(computeScrollProgress(2500, 3000, 900), 1);
  assert.equal(computeScrollProgress(100, 900, 900), 0);
});

test('getActiveNavSectionId tracks scrolled section below hero threshold', () => {
  const rects = [
    { id: 'showcase', top: -400 },
    { id: 'how', top: 120 },
    { id: 'features', top: 680 },
  ];
  assert.equal(getActiveNavSectionId(rects, 100, 900), null);
  assert.equal(getActiveNavSectionId(rects, 400, 900), 'how');
});

test('estimateOutputSizeMb computes expected file size string', () => {
  assert.equal(estimateOutputSizeMb(10, 65), '81.3 МБ');
});

test('isExternalDownloadUrl detects http/https release links vs local relative paths', () => {
  assert.equal(isExternalDownloadUrl('./Wex.Metod.exe'), false);
  assert.equal(isExternalDownloadUrl('/Wex.Metod.exe'), false);
  assert.equal(
    isExternalDownloadUrl('https://github.com/WexXStudio/Wex.Metod/releases/download/v1.0.4/Wex.Metod.exe'),
    true
  );
});
