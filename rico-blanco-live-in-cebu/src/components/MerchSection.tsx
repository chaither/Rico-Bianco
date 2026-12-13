import { Disc3 } from 'lucide-react';
import { motion } from 'motion/react';
import { MERCH_ITEMS } from '../data/concertData';
import {
  EDITORIAL_EASE,
  ParallaxFloat,
  ParallaxImage,
  ParallaxWatermark,
} from './Parallax';

function CustomEventPosterArtwork() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#141414] p-4 sm:p-8">
      <div className="relative flex aspect-[3/4] w-full max-w-[220px] flex-col justify-between overflow-hidden rounded-xs border border-cream/20 bg-cream p-4 text-obsidian shadow-2xl sm:max-w-[260px] sm:p-6">
        <div>
          <p className="text-[9px] font-semibold tracking-[0.22em] text-crimson uppercase">
            Golden Stage Events
          </p>
          <h4 className="font-display mt-1.5 text-4xl font-bold tracking-tight text-obsidian uppercase leading-[0.88]">
            Rico
            <br />
            Blanco
          </h4>
          <p className="font-display mt-1.5 text-base font-semibold tracking-[0.16em] text-crimson uppercase">
            Live in Cebu
          </p>
        </div>

        <div className="my-2 flex items-center justify-center">
          <svg viewBox="0 0 160 110" className="h-24 w-full" aria-hidden="true">
            <circle cx="80" cy="55" r="44" fill="#080808" />
            <circle
              cx="80"
              cy="55"
              r="36"
              fill="none"
              stroke="#F5F1EA"
              strokeWidth="0.6"
              strokeOpacity="0.3"
            />
            <circle
              cx="80"
              cy="55"
              r="28"
              fill="none"
              stroke="#F5F1EA"
              strokeWidth="0.6"
              strokeOpacity="0.25"
            />
            <circle cx="80" cy="55" r="17" fill="#8F101B" />
            <circle cx="80" cy="55" r="4" fill="#F5F1EA" />
            <path
              d="M 8 55 Q 24 38 40 55 T 72 55 M 88 55 Q 104 72 120 55 T 152 55"
              fill="none"
              stroke="#C62835"
              strokeWidth="1.5"
              strokeOpacity="0.6"
            />
          </svg>
        </div>

        <div className="border-t border-obsidian/20 pt-2.5">
          <p className="text-[9px] font-semibold tracking-wider text-obsidian uppercase">
            SM Seaside Cebu Arena
          </p>
          <p className="text-[8px] tracking-wider text-[#555555] uppercase">
            Proposed Concept · Subject to Authorization
          </p>
        </div>
      </div>
    </div>
  );
}

export default function MerchSection() {
  return (
    <section
      id="merchandise"
      className="relative overflow-hidden border-t border-cream/10 bg-obsidian py-16 sm:py-24 lg:py-36"
    >
      {/* Subtle Drifting Background Watermark */}
      <ParallaxWatermark
        text="COLLECTOR · EDITION · KEEPSAKES"
        direction="right"
        distance={110}
        className="absolute top-12 inset-x-0 z-0 text-[12vw] text-cream/[0.025]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-cream/12 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-crimson-bright uppercase">
              06 · Souvenirs &amp; Merchandise Concepts
            </p>
            <h2 className="font-display mt-3 text-balance text-4xl font-bold tracking-tight text-cream uppercase leading-[0.94] sm:text-6xl">
              Take Home the Memory.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-cream-muted">
            Editorial keepsake concepts pairing vintage rock craftsmanship with crimson accents.
            All artist-branded merchandise remains subject to formal authorization.
          </p>
        </div>

        {/* Staggered Asymmetric Editorial Composition with Opposing Parallax Columns */}
        <div className="mt-12 grid grid-cols-1 gap-10 sm:mt-16 sm:gap-12 md:grid-cols-12 md:gap-10">
          {MERCH_ITEMS.map((item, idx) => {
            const isWide = idx === 0 || idx === 3;
            const colSpan = isWide ? 'md:col-span-7' : 'md:col-span-5';
            const staggerOffset =
              idx === 1
                ? 'md:mt-16'
                : idx === 2
                  ? 'md:-mt-6'
                  : idx === 3
                    ? 'md:mt-12'
                    : '';
            // Opposing vertical parallax speeds create tactile editorial depth
            const floatOffset = idx % 2 === 0 ? 22 : -22;

            return (
              <ParallaxFloat
                key={item.id}
                offset={floatOffset}
                className={`${colSpan} ${staggerOffset}`}
              >
                <motion.article
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: idx * 0.06, ease: EDITORIAL_EASE }}
                  className="group flex flex-col"
                >
                  <div className="relative overflow-hidden rounded-sm border border-cream/12 bg-charcoal">
                    {item.visualType === 'poster' ? (
                      <div
                        className={`overflow-hidden ${
                          isWide ? 'aspect-[16/10]' : 'aspect-square'
                        }`}
                      >
                        <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]">
                          <CustomEventPosterArtwork />
                        </div>
                      </div>
                    ) : (
                      <ParallaxImage
                        src={item.image ?? ''}
                        alt={`${item.name} — ${item.edition}`}
                        speed={8}
                        scaleRange={[1.12, 1.04]}
                        className={isWide ? 'aspect-[16/10] w-full' : 'aspect-square w-full'}
                        imgClassName="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        fallback={
                          <div className="flex h-full w-full items-center justify-center bg-charcoal">
                            <Disc3 className="h-12 w-12 text-crimson" />
                          </div>
                        }
                      />
                    )}
                  </div>

                  <div className="mt-5 flex flex-col justify-between gap-2 border-b border-cream/10 pb-5 sm:flex-row sm:items-baseline">
                    <div>
                      <p className="text-xs font-medium tracking-[0.18em] text-crimson-bright uppercase">
                        {item.edition}
                      </p>
                      <h3 className="font-display mt-1 text-2xl font-bold text-cream uppercase sm:text-3xl">
                        {item.name}
                      </h3>
                    </div>
                    <span className="text-xs text-cream-muted">{item.tierNote}</span>
                  </div>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream-muted">
                    {item.description}
                  </p>
                </motion.article>
              </ParallaxFloat>
            );
          })}
        </div>
      </div>
    </section>
  );
}
