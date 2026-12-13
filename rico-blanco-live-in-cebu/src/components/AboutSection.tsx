import { Disc3 } from 'lucide-react';
import { motion } from 'motion/react';
import { CONCERT_IMAGES, EVENT_DETAILS } from '../data/concertData';
import {
  EDITORIAL_EASE,
  ParallaxFloat,
  ParallaxImage,
  ParallaxWatermark,
} from './Parallax';

export default function AboutSection() {
  return (
    <section
      id="artist"
      className="relative overflow-hidden border-t border-cream/10 bg-charcoal py-16 sm:py-24 lg:py-36"
    >
      {/* Subtle Drifting Background Watermark */}
      <ParallaxWatermark
        text="FEATURED ARTIST · RICO BLANCO"
        direction="left"
        distance={110}
        className="absolute -top-6 inset-x-0 z-0 text-[13vw] text-cream/[0.025]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6">
        {/* Asymmetric Editorial Composition */}
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Side: Tall Editorial Stage Gear Frame with Spring Parallax */}
          <ParallaxFloat offset={24} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-sm border border-cream/12 bg-obsidian shadow-xl shadow-black/40">
              <ParallaxImage
                src={CONCERT_IMAGES.artistPortrait}
                alt="Portrait of Rico Blanco"
                speed={9}
                scaleRange={[1.12, 1.03]}
                className="aspect-[3/4] w-full"
                imgClassName="h-full w-full object-cover object-top"
                fallback={
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-obsidian p-8">
                    <Disc3 className="h-12 w-12 text-crimson" />
                  </div>
                }
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
              <div className="relative border-t border-cream/10 bg-obsidian px-4 py-3.5 sm:px-6 sm:py-4">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-crimson-bright uppercase">
                  Featured Headliner · Rico Blanco
                </p>
                <p className="mt-1 text-xs leading-relaxed text-cream-muted">
                  Proposed headliner for Golden Stage Events&apos; one-night vintage rock
                  celebration in Cebu City.
                </p>
              </div>
            </div>
          </ParallaxFloat>

          {/* Right Side: Oversized Typography & Biography Introduction (Counter-Drift) */}
          <ParallaxFloat offset={-18} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            >
              <p className="text-xs font-medium tracking-[0.2em] text-crimson-bright uppercase">
                01 · The Featured Artist
              </p>

              <h2 className="font-display mt-4 text-balance text-4xl font-bold tracking-tight text-cream uppercase leading-[0.94] sm:text-6xl lg:text-7xl">
                The Voice Behind Generations of Rock.
              </h2>

              <p className="font-display mt-5 text-xl font-medium tracking-wider text-cream-muted uppercase sm:text-2xl">
                Proposed Headliner: Rico Blanco
              </p>

              <div className="mt-8 space-y-5 text-base leading-relaxed text-cream-muted">
                <p>
                  Across more than two decades of songwriting, arena performances, and genre-shaping
                  arrangements, <span className="font-medium text-cream">Rico Blanco</span> has
                  helped define modern Filipino rock. From intimate acoustic verses to thunderous
                  full-band choruses, his live shows command audiences across generations.
                </p>
                <p>
                  Conceived by{' '}
                  <span className="font-medium text-cream">Golden Stage Events</span> and planned by{' '}
                  <span className="font-medium text-cream">Nathaniel</span> as a one-night vintage
                  rock celebration in Cebu City, this proposed concert unites analog-inspired
                  stagecraft, warm concert lighting, and arena acoustics for an unforgettable
                  evening of shared music.
                </p>
                <p className="text-sm text-cream-muted/80">
                  All event specifications—including artist participation, SM Seaside Cebu Arena
                  venue booking, NUSTAR Hotel Cebu accommodation plans, date, and ticket
                  allocations—are proposed and remain subject to formal confirmation.
                </p>
              </div>

              {/* Clean Typographic Event Specification Strip */}
              <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-cream/12 pt-7 sm:mt-12 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-6 sm:pt-8">
                {EVENT_DETAILS.map((item) => (
                  <div key={item.id} className="min-w-0">
                    <p className="text-[11px] font-medium tracking-[0.14em] text-cream-muted uppercase sm:tracking-[0.16em]">
                      {item.label}
                    </p>
                    <p className="font-display mt-1.5 text-lg font-semibold text-cream sm:text-xl">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-xs text-cream-muted/80">{item.note}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </ParallaxFloat>
        </div>
      </div>
    </section>
  );
}
