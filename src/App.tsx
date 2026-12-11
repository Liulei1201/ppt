import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  NotebookText,
  Printer,
} from 'lucide-react';
import { SLIDE_SECTIONS, SLIDES_META } from './data/slides';
import { SlideOverviewModal } from './components/SlideOverviewModal';
import { SpeakerNotesDrawer } from './components/SpeakerNotesDrawer';
import {
  SlideCase1Architecture,
  SlideCover,
  SlideQualityGates,
  SlideSampleDateBug,
  SlideWorkflow,
} from './components/slides/SlidesPartOne';
import {
  SlideAppendix,
  SlideCase1Resilience,
  SlideCase2Invoice,
  SlideCase3Login,
  SlideSummary,
} from './components/slides/SlidesPartTwo';

const EASE = [0.16, 1, 0.3, 1] as const;

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 28 : -28,
    filter: 'blur(4px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -24 : 24,
    filter: 'blur(4px)',
  }),
};

function renderSlideByIndex(index: number, onGoToSlide: (idx: number) => void) {
  switch (index) {
    case 0:
      return <SlideCover onGoToSlide={onGoToSlide} />;
    case 1:
      return <SlideWorkflow />;
    case 2:
      return <SlideQualityGates />;
    case 3:
      return <SlideSampleDateBug />;
    case 4:
      return <SlideCase1Architecture />;
    case 5:
      return <SlideCase1Resilience />;
    case 6:
      return <SlideCase2Invoice />;
    case 7:
      return <SlideCase3Login />;
    case 8:
      return <SlideSummary />;
    case 9:
      return <SlideAppendix />;
    default:
      return <SlideCover onGoToSlide={onGoToSlide} />;
  }
}

export default function App() {
  const [[currentSlide, direction], setSlideState] = useState<[number, number]>([0, 1]);
  const [showNotes, setShowNotes] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const [isTheaterMode, setIsTheaterMode] = useState(false);

  const totalSlides = SLIDES_META.length;
  const activeMeta = SLIDES_META[currentSlide];

  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= totalSlides || nextIndex === currentSlide) return;
      setSlideState([nextIndex, nextIndex > currentSlide ? 1 : -1]);
    },
    [currentSlide, totalSlides],
  );

  const goNext = useCallback(() => {
    setSlideState(([prev]) => (prev < totalSlides - 1 ? [prev + 1, 1] : [prev, 1]));
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setSlideState(([prev]) => (prev > 0 ? [prev - 1, -1] : [prev, -1]));
  }, []);

  const toggleTheaterFullscreen = useCallback(async () => {
    if (!isTheaterMode) {
      setIsTheaterMode(true);
      try {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
      } catch {
        // Fallback smoothly to in-viewport theater mode when iframe blocks native fullscreen
      }
    } else {
      setIsTheaterMode(false);
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          await document.exitFullscreen();
        }
      } catch {
        // Ignore exit errors
      }
    }
  }, [isTheaterMode]);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsTheaterMode(false);
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        if (showOverview) return;
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        if (showOverview) return;
        e.preventDefault();
        goPrev();
      } else if (e.key === 'n' || e.key === 'N') {
        setShowNotes((prev) => !prev);
      } else if (e.key === 'g' || e.key === 'G') {
        setShowOverview((prev) => !prev);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        void toggleTheaterFullscreen();
      } else if (e.key === 'Escape') {
        if (showOverview) {
          setShowOverview(false);
        } else if (isTheaterMode) {
          void toggleTheaterFullscreen();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, isTheaterMode, showOverview, toggleTheaterFullscreen]);

  const progressPct = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-[#060913] text-slate-100">
        {/* Ambient atmospheric radial lighting behind frosted glass surfaces */}
        <div className="no-print pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
          <div className="ambient-orb-a absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full bg-blue-600/20 blur-[130px]" />
          <div className="ambient-orb-b absolute -right-24 -bottom-32 h-[540px] w-[540px] rounded-full bg-indigo-500/18 blur-[140px]" />
          <div className="absolute top-1/3 left-1/2 h-[380px] w-[620px] -translate-x-1/2 rounded-full bg-sky-500/[0.08] blur-[150px]" />
        </div>

        {/* Top Bar Contract: strictly 1 row, 3 zones separated by gap-8 */}
        {!isTheaterMode && (
          <header className="no-print glass-bar relative z-20 border-b border-white/10">
            <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-3.5">
              {/* Zone 1: Single text element wordmark */}
              <button
                type="button"
                onClick={() => goToSlide(0)}
                className="text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
              >
                技术答辩演示
              </button>

              {/* Zone 2: 4 single-line text navigation links */}
              <nav
                className="hidden items-center gap-6 text-sm font-medium md:flex"
                aria-label="演示章节导航"
              >
                {SLIDE_SECTIONS.map((sec) => {
                  const isActive = activeMeta.section === sec.key;
                  return (
                    <button
                      key={sec.key}
                      type="button"
                      onClick={() => goToSlide(sec.startSlide)}
                      className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 ${
                        isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                      }`}
                    >
                      {sec.label}
                      {isActive && (
                        <motion.span
                          layoutId="topnav-active-line"
                          transition={{ duration: 0.22, ease: EASE }}
                          className="absolute right-0 -bottom-[1px] left-0 h-0.5 bg-blue-400"
                        />
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Zone 3: 1 primary action */}
              <div className="flex items-center shrink-0">
                <button
                  type="button"
                  onClick={toggleTheaterFullscreen}
                  className="inline-flex items-center gap-2 border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white/18 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>全屏演示</span>
                </button>
              </div>
            </div>
          </header>
        )}

        {/* Main Interactive Presentation Stage */}
        <main
          className={`no-print relative z-10 ${
            isTheaterMode
              ? 'fixed inset-0 z-40 flex flex-col justify-between bg-[#060913]/95 p-4 backdrop-blur-xl lg:p-6'
              : 'mx-auto max-w-[1280px] px-4 py-6 sm:px-6'
          }`}
        >
          {/* Frosted Glass Slide Frame */}
          <div
            className={`glass-stage mx-auto w-full overflow-hidden border border-white/12 ${
              isTheaterMode
                ? 'flex-1 max-w-[1360px] overflow-y-auto'
                : 'max-w-[1220px] min-h-[600px] lg:min-h-[640px]'
            }`}
          >
            {/* Smooth animated progress hairline */}
            <div className="h-0.5 w-full bg-white/10">
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-blue-500 to-sky-400"
                initial={false}
                animate={{ scaleX: progressPct / 100 }}
                transition={{ duration: 0.25, ease: EASE }}
              />
            </div>

            <div className="relative h-[calc(100%-2px)] min-h-[596px] lg:min-h-[636px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeMeta.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.24, ease: EASE }}
                  className="h-full min-h-[596px] lg:min-h-[636px]"
                >
                  {renderSlideByIndex(currentSlide, goToSlide)}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Frosted Glass Presentation Toolbar below the stage */}
          <div
            className={`glass-panel mx-auto mt-4 flex w-full flex-wrap items-center justify-between gap-4 border border-white/12 px-5 py-3 ${
              isTheaterMode ? 'max-w-[1360px]' : 'max-w-[1220px]'
            }`}
          >
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                disabled={currentSlide === 0}
                className="inline-flex h-10 items-center gap-1.5 border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.1] disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>上一页</span>
              </button>

              <button
                type="button"
                onClick={goNext}
                disabled={currentSlide === totalSlides - 1}
                className="inline-flex h-10 items-center gap-1.5 border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.1] disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <span>下一页</span>
                <ChevronRight className="h-4 w-4" />
              </button>

              <span className="ml-2 tabular-nums text-xs text-slate-400">
                {String(currentSlide + 1).padStart(2, '0')} / {totalSlides}
                <span className="mx-2 text-white/20" aria-hidden="true">
                  ·
                </span>
                <span className="hidden sm:inline text-slate-200">{activeMeta.shortTitle}</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowNotes((prev) => !prev)}
                className={`inline-flex h-10 items-center gap-1.5 border px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                  showNotes
                    ? 'border-blue-400/60 bg-blue-500/20 text-blue-200'
                    : 'border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]'
                }`}
              >
                <NotebookText className="h-3.5 w-3.5" />
                <span>{showNotes ? '收起口播稿' : '演讲口播稿'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowOverview(true)}
                className="inline-flex h-10 items-center gap-1.5 border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.1] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>目录总览</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="hidden h-10 items-center gap-1.5 border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.1] sm:inline-flex whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>打印 / PDF</span>
              </button>

              {isTheaterMode && (
                <button
                  type="button"
                  onClick={toggleTheaterFullscreen}
                  className="inline-flex h-10 items-center gap-1.5 border border-white/20 bg-white/12 px-3.5 text-xs font-medium text-white transition-colors hover:bg-white/20 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <Minimize2 className="h-3.5 w-3.5" />
                  <span>退出全屏</span>
                </button>
              )}
            </div>
          </div>

          {/* Collapsible Verbatim Oral Script & Delivery Reminders */}
          {!isTheaterMode && (
            <SpeakerNotesDrawer
              open={showNotes}
              slide={activeMeta}
              onClose={() => setShowNotes(false)}
            />
          )}
        </main>

        {/* Slide Overview Grid Modal */}
        <SlideOverviewModal
          open={showOverview}
          currentSlide={currentSlide}
          onSelectSlide={goToSlide}
          onClose={() => setShowOverview(false)}
        />

        {/* Print-only Full 10-Slide Deck for Landscape PDF Export */}
        <div className="print-deck hidden">
          {SLIDES_META.map((slide) => (
            <section key={slide.id} className="print-slide min-h-[175mm] bg-[#0b1120] text-slate-100">
              {renderSlideByIndex(slide.index, goToSlide)}
            </section>
          ))}
        </div>
      </div>
    </MotionConfig>
  );
}
