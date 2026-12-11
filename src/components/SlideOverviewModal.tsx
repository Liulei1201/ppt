import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { SLIDES_META } from '../data/slides';

interface SlideOverviewModalProps {
  open: boolean;
  currentSlide: number;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export function SlideOverviewModal({
  open,
  currentSlide,
  onSelectSlide,
  onClose,
}: SlideOverviewModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="幻灯片目录总览"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="glass-stage flex max-h-[86vh] w-full max-w-5xl flex-col border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <h2 className="text-base font-semibold tracking-wide text-white">
                  幻灯片总览（共 10 页）
                </h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  点击任意页面快速跳转 · 快捷键 G 打开或关闭总览
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                aria-label="关闭总览"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 overflow-y-auto p-6 sm:grid-cols-2 lg:grid-cols-3">
              {SLIDES_META.map((slide, idx) => {
                const active = slide.index === currentSlide;
                return (
                  <motion.button
                    key={slide.id}
                    type="button"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.2,
                      delay: Math.min(idx * 0.025, 0.2),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -2 }}
                    onClick={() => {
                      onSelectSlide(slide.index);
                      onClose();
                    }}
                    className={`flex flex-col justify-between border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                      active
                        ? 'border-blue-400/60 bg-blue-500/15'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.07]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span className="tabular-nums font-mono">
                          {String(slide.index + 1).padStart(2, '0')} · {slide.sectionLabel}
                        </span>
                        <span className="tabular-nums">{slide.durationHint}</span>
                      </div>
                      <div className="mt-2 text-sm font-semibold tracking-wide text-slate-100">
                        {slide.title}
                      </div>
                    </div>
                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-400">
                      {slide.script[0]}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
