import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, X } from 'lucide-react';
import type { SlideMeta } from '../data/slides';

interface SpeakerNotesDrawerProps {
  open: boolean;
  slide: SlideMeta;
  onClose: () => void;
}

export function SpeakerNotesDrawer({ open, slide, onClose }: SpeakerNotesDrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="no-print glass-panel mx-auto mt-4 w-full max-w-[1220px] border border-white/12 p-6"
          aria-label="演讲口播稿与答辩提醒"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 text-sm font-semibold tracking-wide text-white">
              <BookOpen className="h-4 w-4 text-blue-400" />
              <span>第 {String(slide.index + 1).padStart(2, '0')} 页 · 口播稿（照念版）</span>
              <span className="text-xs font-normal text-slate-400">
                · 建议时长 {slide.durationHint}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              aria-label="收起口播稿"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-2.5 text-sm leading-relaxed tracking-wide text-slate-200 lg:col-span-8">
              {slide.script.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-300 lg:border-t-0 lg:border-l lg:border-white/10 lg:pt-0 lg:pl-6 lg:col-span-4">
              <div className="font-semibold text-white">答辩节奏与口径提醒</div>
              <p className="mt-1.5 text-slate-300">
                {slide.deliveryNote ?? '保持平稳语速，段落之间停一拍。'}
              </p>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
