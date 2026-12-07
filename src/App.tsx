import { useEffect, useState } from 'react';
import { DownloadModal } from './components/DownloadModal';
import { FaqSection } from './components/FaqSection';
import { FeaturesBento } from './components/FeaturesBento';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { WorkflowSection } from './components/WorkflowSection';
import { NAV_ITEMS, SITE_CONFIG } from './data/siteContent';
import {
  computeScrollProgress,
  getActiveNavSectionId,
  isExternalDownloadUrl,
} from './utils/showcaseLogic';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isMobileDevice, setIsMobileDevice] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const isWindows = /Windows NT/.test(navigator.userAgent);
    setIsMobileDevice(coarse && !isWindows);
  }, []);

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setIsScrolled(y > 18);
      setScrollProgress(
        computeScrollProgress(
          y,
          document.documentElement.scrollHeight,
          window.innerHeight
        )
      );

      const rects = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        return {
          id: item.id,
          top: el ? el.getBoundingClientRect().top : Number.POSITIVE_INFINITY,
        };
      });
      setActiveSectionId(getActiveNavSectionId(rects, y, window.innerHeight));
    };

    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    updateScrollState();

    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDownloadClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    if (isMobileDevice) {
      const shareUrl = `${window.location.origin}/`;
      try {
        if (navigator.share) {
          await navigator.share({
            title: 'Wex.Metod',
            text: `Скачать Wex.Metod ${SITE_CONFIG.version} для Windows`,
            url: shareUrl,
          });
          return;
        }
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
      }
      try {
        await navigator.clipboard.writeText(shareUrl);
        setToastMessage('Ссылка скопирована. Открой её на компьютере с Windows');
      } catch {
        setToastMessage(shareUrl);
      }
      return;
    }

    if (isExternalDownloadUrl(SITE_CONFIG.downloadUrl)) {
      const link = document.createElement('a');
      link.href = SITE_CONFIG.downloadUrl;
      link.download = 'Wex.Metod.exe';
      link.rel = 'noopener noreferrer';
      document.body.append(link);
      link.click();
      link.remove();
      return;
    }

    for (const candidate of [SITE_CONFIG.downloadUrl, './WEX.METOD.exe']) {
      try {
        const res = await fetch(candidate, { method: 'HEAD' });
        const ct = res.headers.get('content-type') || '';
        if (res.ok && !ct.includes('text/html')) {
          const link = document.createElement('a');
          link.href = candidate;
          link.download = 'Wex.Metod.exe';
          document.body.append(link);
          link.click();
          link.remove();
          return;
        }
      } catch {
        // Fallback to Telegram download modal when local binary is absent
      }
    }

    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <div
        id="scroll-progress"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[1.5px] origin-left bg-[var(--accent-primary)]"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <a
        href="#main"
        className="fixed top-2 -left-[9999px] z-[60] rounded-[var(--radius-sm)] bg-[var(--text-primary)] px-3.5 py-2 text-sm font-semibold text-[var(--bg-canvas)] focus:left-3.5"
      >
        К содержимому
      </a>

      <Header
        isScrolled={isScrolled}
        activeSectionId={activeSectionId}
        isMobileDevice={isMobileDevice}
        onDownloadClick={handleDownloadClick}
        onAnchorClick={handleAnchorClick}
      />

      <main id="main">
        <HeroSection
          isMobileDevice={isMobileDevice}
          onDownloadClick={handleDownloadClick}
        />
        <WorkflowSection />
        <FeaturesBento />
        <FaqSection />
        <FinalCta
          isMobileDevice={isMobileDevice}
          onDownloadClick={handleDownloadClick}
        />
      </main>

      <Footer />

      <DownloadModal open={modalOpen} onClose={() => setModalOpen(false)} />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-[65] max-w-[calc(100vw-32px)] -translate-x-1/2 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-[18px] py-3 text-sm text-[var(--text-primary)] shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
