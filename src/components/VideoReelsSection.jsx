import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { VIDEO_REELS } from '../data/siteData';

export default function VideoReelsSection({ className = 'py-16' }) {
  const [centerIndex, setCenterIndex] = useState(0);
  const [activeModal, setActiveModal] = useState(null);
  const videoRefs = useRef({});

  const total = VIDEO_REELS.length;
  const prev = () => setCenterIndex((i) => (i - 1 + total) % total);
  const next = () => setCenterIndex((i) => (i + 1) % total);

  useEffect(() => {
    const handleKey = (e) => {
      if (activeModal && e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeModal]);

  const visibleOffsets = [-2, -1, 0, 1, 2];

  return (
    <section id="video-production" className={`relative overflow-hidden ${className}`}>
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold mb-2">
            Video <span className="text-[#16A34A] dark:text-[#4ADE80]">Production</span>
          </h2>
          <p className="text-sm text-slate-600 dark:text-zinc-400 max-w-lg mx-auto">
            Script to screen video creation designed for modern platforms and social media.
          </p>
        </div>

        <div className="relative flex items-center justify-center">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous video"
            className="hidden md:flex absolute left-0 z-30 w-10 h-10 rounded-full bg-white dark:bg-[#111114] border border-slate-200 dark:border-white/15 items-center justify-center hover:bg-[#16A34A] hover:text-white transition-all shadow cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="w-full flex items-center justify-center gap-3 py-4 min-h-[420px] relative overflow-hidden">
            {visibleOffsets.map((offset) => {
              const idx = (centerIndex + offset + total) % total;
              const reel = VIDEO_REELS[idx];
              const isCenter = offset === 0;
              const dist = Math.abs(offset);

              return (
                <motion.div
                  key={`${reel.id}-${offset}`}
                  layout
                  animate={{
                    scale: isCenter ? 1 : dist === 1 ? 0.85 : 0.72,
                    opacity: isCenter ? 1 : dist === 1 ? 0.75 : 0.4,
                  }}
                  onClick={() => (isCenter ? setActiveModal(reel) : setCenterIndex(idx))}
                  className={`group relative rounded-3xl overflow-hidden shrink-0 cursor-pointer bg-neutral-900 border-2 ${
                    dist === 2 ? 'hidden lg:block w-[170px] aspect-[9/16]' : ''
                  } ${dist === 1 ? 'hidden sm:block w-[200px] aspect-[9/16]' : ''} ${
                    isCenter ? 'w-[235px] aspect-[9/16] border-[#16A34A] shadow-2xl z-20' : 'border-transparent z-10'
                  }`}
                >
                  <video
                    ref={(el) => (videoRefs.current[reel.id] = el)}
                    src={reel.videoUrl}
                    muted
                    playsInline
                    loop
                    autoPlay={isCenter}
                    preload="metadata"
                    className="w-full h-full object-cover pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-10 h-10 rounded-full bg-[#16A34A] text-white flex items-center justify-center">
                      <Play className="w-4 h-4 fill-white ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute bottom-3.5 inset-x-3.5 text-left">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-[#16A34A] text-white text-[9px] font-bold uppercase mb-1">
                      {reel.category}
                    </span>
                    <div className="text-white font-bold text-sm">{reel.title}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next video"
            className="hidden md:flex absolute right-0 z-30 w-10 h-10 rounded-full bg-white dark:bg-[#111114] border border-slate-200 dark:border-white/15 items-center justify-center hover:bg-[#16A34A] hover:text-white transition-all shadow cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[320px] w-full bg-white dark:bg-[#111114] border-2 border-[#16A34A] rounded-3xl overflow-hidden shadow-2xl p-2.5"
            >
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 z-30 w-8 h-8 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <video src={activeModal.videoUrl} controls autoPlay playsInline className="w-full aspect-[9/16] rounded-2xl object-cover bg-black" />
              <div className="pt-2.5 px-2 pb-1">
                <div className="text-[10px] font-bold uppercase text-[#16A34A]">{activeModal.category}</div>
                <div className="font-bold text-sm">{activeModal.title}</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
