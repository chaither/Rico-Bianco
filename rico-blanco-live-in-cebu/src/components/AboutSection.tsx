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
      className="relative overflow-hidden border-t border-cream/10 bg-charcoal py-24 lg:py-36"
    >
      {/* Subtle Drifting Background Watermark */}
      <ParallaxWatermark
        text="FEATURED ARTIST · RICO BLANCO"
        direction="left"
        distance={110}
        className="absolute -top-6 inset-x-0 z-0 text-[13vw] text-cream/[0.025]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6">
        {/* Asymmetric Editorial Composition */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Side: Tall Editorial Stage Gear Frame with Spring Parallax */}
          <ParallaxFloat offset={24} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-sm border border-cream/12 bg-obsidian shadow-xl shadow-black/40">
              <ParallaxImage
                src={CONCERT_IMAGES.artistMicGuitar}
                alt="Vintage stage microphone, black electric guitar, and tweed tube amplifier under warm stage light"
                speed={9}
                scaleRange={[1.12, 1.03]}
                className="aspect-[3/4] w-full"
                fallback={
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-obsidian p-8">
                    <Disc3 className="h-12 w-12 text-crimson" />
                  </div>
                }
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
              <div className="relative border-t border-cream/10 bg-obsidian px-6 py-4">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-crimson-bright uppercase">
                  Editorial Spotlight · Portrait Placeholder
                </p>
                <p className="mt-1 text-xs leading-relaxed text-cream-muted">
                  Authorized promotional portrait of Rico Blanco will be placed here upon formal
                  management confirmation.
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

              <h2 className="font-display mt-4 text-balance text-5xl font-bold tracking-tight text-cream uppercase leading-[0.94] sm:text-6xl lg:text-7xl">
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
                  <span className="font-medium text-cream">Golden Stage Events</span> as a
                  one-night vintage rock celebration in Cebu City, this proposed concert unites
                  analog-inspired stagecraft, warm concert lighting, and arena acoustics for an
                  unforgettable evening of shared music.
                </p>
                <p className="text-sm text-cream-muted/80">
                  All event specifications—including artist participation, SM Seaside Cebu Arena
                  venue booking, NUSTAR Hotel Cebu accommodation plans, date, and ticket
                  allocations—are proposed and remain subject to formal confirmation.
                </p>
              </div>

              {/* Clean Typographic Event Specification Strip */}
              <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-cream/12 pt-8 sm:grid-cols-3">
                {EVENT_DETAILS.map((item) => (
                  <div key={item.id}>
                    <p className="text-[11px] font-medium tracking-[0.16em] text-cream-muted uppercase">
                      {item.label}
                    </p>
                    <p className="font-display mt-1.5 text-xl font-semibold text-cream">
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
