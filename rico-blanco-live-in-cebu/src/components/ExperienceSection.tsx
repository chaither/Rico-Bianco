import { useRef } from 'react';
import { Radio } from 'lucide-react';
import { motion, useTransform } from 'motion/react';
import { EXPERIENCE_CHAPTERS, type ExperienceChapter } from '../data/concertData';
import { useParallaxSafe } from '../hooks/useParallaxSafe';
import { EDITORIAL_EASE, ParallaxImage, useSmoothScrollProgress } from './Parallax';

interface ExperienceChapterRowProps {
  chapter: ExperienceChapter;
  index: number;
}

function ExperienceChapterRow({ chapter, index }: ExperienceChapterRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const { enableParallax } = useParallaxSafe();
  const smoothProgress = useSmoothScrollProgress(rowRef);

  const isReversed = index % 2 === 1;

  // Counter-drifting chapter numeral watermark & subtle foreground text depth
  const watermarkY = useTransform(smoothProgress, [0, 1], ['24%', '-24%']);
  const contentY = useTransform(smoothProgress, [0, 1], ['22px', '-22px']);

  return (
    <div
      ref={rowRef}
      className="relative flex min-h-[60svh] w-full items-center overflow-hidden border-t border-cream/10 bg-obsidian md:min-h-[76vh]"
    >
      {/* Full-Bleed Spring-Damped Parallax Background Photo */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <ParallaxImage
          src={chapter.image}
          alt={chapter.alt}
          speed={11}
          horizontalDrift={isReversed ? -2.5 : 2.5}
          scaleRange={[1.14, 1.05]}
          className="h-full w-full"
          imgClassName="h-full w-full object-cover opacity-60"
          fallback={
            <div className="flex h-full w-full items-center justify-center bg-charcoal">
              <Radio className="h-14 w-14 text-crimson/50" />
            </div>
          }
        />
      </div>

      {/* Directional Scrim for High Contrast */}
      <div
        className={`pointer-events-none absolute inset-0 z-10 ${
          isReversed
            ? 'bg-gradient-to-l from-obsidian/95 via-obsidian/75 to-obsidian/45'
            : 'bg-gradient-to-r from-obsidian/95 via-obsidian/75 to-obsidian/45'
        }`}
      />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-obsidian/70 via-transparent to-obsidian/85" />

      {/* Counter-Drifting Oversized Chapter Number Watermark */}
      <motion.span
        aria-hidden="true"
        style={enableParallax ? { y: watermarkY } : undefined}
        className={`font-display pointer-events-none absolute z-10 select-none text-[10rem] font-bold leading-none text-cream/[0.045] will-change-transform sm:text-[16rem] lg:text-[26rem] ${
          isReversed ? 'left-4 sm:left-6 lg:left-16' : 'right-4 sm:right-6 lg:right-16'
        }`}
      >
        {chapter.index}
      </motion.span>

      {/* Editorial Narrative Foreground with Counter-Depth */}
      <div className="relative z-20 mx-auto w-full max-w-[1280px] px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
        <div
          className={`flex flex-col ${
            isReversed ? 'lg:items-end lg:text-right' : 'lg:items-start'
          }`}
        >
          <motion.div
            style={enableParallax ? { y: contentY } : undefined}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="max-w-2xl will-change-transform"
          >
            <div
              className={`flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-crimson-bright uppercase ${
                isReversed ? 'lg:justify-end' : ''
              }`}
            >
              <span className="font-mono-tabular">{chapter.index}</span>
              <span aria-hidden="true">·</span>
              <span className="text-cream">{chapter.kicker}</span>
            </div>

            <h3 className="font-display mt-4 text-balance text-3xl font-bold tracking-tight text-cream uppercase leading-[0.98] sm:text-5xl lg:text-6xl">
              {chapter.title}
            </h3>

            <p className="mt-5 text-base leading-relaxed text-cream-muted sm:text-lg">
              {chapter.description}
            </p>

            <ul
              className={`mt-8 space-y-2.5 border-t border-cream/15 pt-6 text-sm text-cream ${
                isReversed ? 'lg:flex lg:flex-col lg:items-end' : ''
              }`}
            >
              {chapter.highlights.map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-4 bg-crimson-bright" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-cream/10 bg-obsidian">
      {/* Section Intro Banner */}
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-crimson-bright uppercase">
              02 · Concert Experience
            </p>
            <h2 className="font-display mt-3 text-balance text-4xl font-bold tracking-tight text-cream uppercase leading-[0.94] sm:text-6xl">
              Built for Arena Scale.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-cream-muted sm:text-base">
            Scroll through the proposed production layers—spanning panoramic LED screens, touring
            acoustics, dynamic crimson lighting, and the 10,000-guest arena bowl.
          </p>
        </motion.div>
      </div>

      {/* Full-Width Visual Storytelling Chapters */}
      <div>
        {EXPERIENCE_CHAPTERS.map((chapter, idx) => (
          <ExperienceChapterRow key={chapter.id} chapter={chapter} index={idx} />
        ))}
      </div>
    </section>
  );
}
