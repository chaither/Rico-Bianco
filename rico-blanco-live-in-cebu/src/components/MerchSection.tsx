import { Check, Disc3 } from 'lucide-react';
import { motion } from 'motion/react';
import { CONCERT_IMAGES, MERCH_ITEMS } from '../data/concertData';
import { EDITORIAL_EASE, ParallaxFloat, ParallaxWatermark } from './Parallax';

function RicoBlancoCdArtwork() {
  return (
    <div className="relative flex w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#190A0D] via-[#111111] to-obsidian p-4 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,40,53,0.22),transparent_68%)]"
      />
      <div className="relative z-10 w-full overflow-hidden rounded-xs border border-cream/20 bg-white shadow-[0_22px_45px_rgba(0,0,0,0.85)]">
        <img
          src={CONCERT_IMAGES.merchCd}
          alt="Rico Blanco Collector CD souvenir artwork featuring tracklist including Your Universe, Yugto, and Antukin"
          className="h-auto w-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </div>
    </div>
  );
}

export default function MerchSection() {
  const cdItem = MERCH_ITEMS[0];

  return (
    <section
      id="merchandise"
      className="relative overflow-hidden border-t border-cream/10 bg-obsidian py-16 sm:py-24 lg:py-36"
    >
      {/* Subtle Drifting Background Watermark */}
      <ParallaxWatermark
        text="RICO BLANCO · COLLECTOR CD"
        direction="right"
        distance={110}
        className="absolute top-12 inset-x-0 z-0 text-[12vw] text-cream/[0.025]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-cream/12 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-crimson-bright uppercase">
              06 · Souvenirs &amp; Merchandise · CD Only
            </p>
            <h2 className="font-display mt-3 text-balance text-4xl font-bold tracking-tight text-cream uppercase leading-[0.94] sm:text-6xl">
              Take Home the Memory.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-cream-muted">
            Featuring the exclusive Rico Blanco Collector&apos;s CD keepsake concept for Cebu. All
            artist-branded releases remain subject to formal authorization.
          </p>
        </div>

        {/* Single-Focus Rico Blanco Collector CD Showcase */}
        {cdItem && (
          <ParallaxFloat offset={16} className="mt-12 sm:mt-16">
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="group overflow-hidden rounded-sm border border-cream/15 bg-charcoal"
            >
              <div className="grid grid-cols-1 items-center lg:grid-cols-12">
                {/* CD Artwork Visual */}
                <div className="border-b border-cream/10 lg:col-span-7 lg:border-r lg:border-b-0">
                  <RicoBlancoCdArtwork />
                </div>

                {/* CD Details */}
                <div className="p-6 sm:p-8 lg:col-span-5 lg:p-10">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-crimson-bright uppercase">
                    <Disc3 className="h-4 w-4" />
                    <span>{cdItem.edition}</span>
                  </div>

                  <h3 className="font-display mt-3 text-3xl font-bold text-cream uppercase sm:text-4xl">
                    {cdItem.name}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-cream-muted sm:text-base">
                    {cdItem.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-cream/10 pt-5">
                    {cdItem.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-cream/90">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-crimson-bright" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 border-t border-cream/10 pt-4 text-xs text-cream-muted">
                    {cdItem.tierNote}
                  </p>
                </div>
              </div>
            </motion.article>
          </ParallaxFloat>
        )}
      </div>
    </section>
  );
}
