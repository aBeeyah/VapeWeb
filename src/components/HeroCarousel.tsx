import { Box } from 'lucide-react';
import { useEffect, useState } from 'react';
import { HERO_SLIDES } from '../data/catalog';
import { Hero3DStage } from './Hero3DStage';

export function HeroCarousel() {
  const [show3D, setShow3D] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (show3D) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [show3D]);

  return (
    <section className="mx-auto max-w-[1320px] px-4 sm:px-6" aria-label="Featured promotions">
      <div className="relative h-[340px] w-full overflow-hidden bg-[#4f545b] sm:h-[420px] lg:h-[480px]">
        {show3D ? (
          <Hero3DStage onClose={() => setShow3D(false)} />
        ) : (
          <>
            {HERO_SLIDES.map((slide, index) => (
              <img
                key={slide.id}
                src={slide.image}
                alt={slide.alt}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                  index === activeIndex ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              />
            ))}

            {/* 3D Interactive Toggle Button */}
            <button
              type="button"
              onClick={() => setShow3D(true)}
              className="absolute right-4 top-4 flex cursor-pointer items-center gap-1.5 rounded bg-[#111827]/88 px-3.5 py-2 text-[12px] font-semibold text-white shadow-lg transition-colors hover:bg-[#00B8D4]"
            >
              <Box className="h-4 w-4" />
              <span>Interactive 3D Studio</span>
            </button>

            {/* Pagination Dots centered near bottom */}
            <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2.5">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show hero slide ${idx + 1}`}
                  className={`h-2.5 w-2.5 cursor-pointer rounded-full border border-white transition-all ${
                    idx === activeIndex
                      ? 'scale-110 bg-white'
                      : 'bg-white/40 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
