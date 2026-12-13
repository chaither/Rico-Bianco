import { useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { motion, useTransform } from 'motion/react';
import { CONCERT_IMAGES } from '../data/concertData';
import { useParallaxSafe } from '../hooks/useParallaxSafe';
import { scrollToSelector } from '../utils/scroll';
import { EDITORIAL_EASE, ParallaxImage, useSmoothScrollProgress } from './Parallax';

export default function FinaleSection() {
  const finaleRef = useRef<HTMLElement>(null);
  const { enableParallax } = useParallaxSafe();

  const smoothProgress = useSmoothScrollProgress(finaleRef);
  const contentY = useTransform(smoothProgress, [0, 1], ['28px', '-28px']);
  const watermarkX = useTransform(smoothProgress, [0, 1], ['-6%', '6%']);

  const handleInquiryScroll = () => {
    scrollToSelector('#inquiry-form-card', 'center');
    const input = document.getElementById('inquiry-name');
    if (input) {
      setTimeout(() => input.focus(), 450);
    }
  };

  return (
    <section
      id="finale"
      ref={finaleRef}
      className="relative flex min-h-[62svh] items-center justify-center overflow-hidden border-t border-cream/10 bg-obsidian py-20 text-center sm:py-28 md:min-h-[78vh]"
    >
      {/* Spring-Damped Slow-Zoom Parallax Background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <ParallaxImage
          src={CONCERT_IMAGES.finaleCrowd}
          alt="Ten thousand concertgoers illuminated by crimson and warm overhead beams in a packed arena"
          speed={10}
          scaleRange={[1.04, 1.15]}
          className="h-full w-full"
          imgClassName="h-full w-full object-cover opacity-55"
          fallback={
            <div className="h-full w-full bg-gradient-to-t from-[#19080B] via-obsidian to-charcoal" />
          }
        />
      </div>
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-obsidian/85 via-obsidian/55 to-obsidian" />
      <div className="concert-grain pointer-events-none absolute inset-0 z-10 opacity-75" />

      {/* Subtle Horizontal Drifting Watermark */}
      <motion.span
        aria-hidden="true"
        style={enableParallax ? { x: watermarkX } : undefined}
        className="font-display pointer-events-none absolute z-10 select-none whitespace-nowrap text-[16vw] font-bold tracking-tight text-cream/[0.04] uppercase leading-none will-change-transform"
      >
        ENCORE · CEBU
      </motion.span>

      <motion.div
        style={enableParallax ? { y: contentY } : undefined}
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className="relative z-20 mx-auto max-w-4xl px-4 will-change-transform sm:px-6"
      >
        <p className="text-xs font-semibold tracking-[0.24em] text-crimson-bright uppercase">
          Golden Stage Events
        </p>
        <h2 className="font-display mt-4 text-balance text-4xl font-bold tracking-tight text-cream uppercase leading-[0.9] sm:text-6xl md:text-7xl lg:text-[6.5rem]">
          The Music Never Ends.
        </h2>
        <p className="font-display mt-4 text-xl font-medium tracking-[0.18em] text-cream uppercase sm:mt-5 sm:text-3xl sm:tracking-[0.2em]">
          Rico Blanco Live in Cebu
        </p>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream-muted sm:text-base">
          Proposed one-night vintage rock arena production at SM Seaside Cebu Arena. Stay connected
          for confirmed date, artist, and authorized ticketing announcements.
        </p>

        <div className="mt-8 flex justify-center sm:mt-10">
          <button
            type="button"
            onClick={handleInquiryScroll}
            className="inline-flex min-h-[50px] w-full items-center justify-center gap-3 rounded-sm bg-crimson px-8 py-3.5 text-xs font-semibold tracking-[0.18em] text-cream uppercase transition-colors duration-150 hover:bg-crimson-bright whitespace-nowrap sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
          >
            <span>Event Inquiry</span>
            <ArrowDownRight className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
