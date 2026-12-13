import { useRef } from 'react';
import { Clock } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { EVENT_PROGRAM } from '../data/concertData';
import { EDITORIAL_EASE, ParallaxImage, ParallaxWatermark } from './Parallax';

export default function ScheduleSection() {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section
      id="schedule"
      className="relative overflow-x-clip border-t border-cream/10 bg-obsidian py-16 sm:py-24 lg:py-32"
    >
      {/* Subtle Drifting Watermark */}
      <ParallaxWatermark
        text="SHOW PROGRAM · ONE NIGHT"
        direction="left"
        distance={100}
        className="absolute top-12 inset-x-0 z-0 text-[12vw] text-cream/[0.02]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Header Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-medium tracking-[0.2em] text-crimson-bright uppercase">
                04 · Concert Timeline
              </p>
              <h2 className="font-display mt-3 text-balance text-4xl font-bold tracking-tight text-cream uppercase leading-[0.94] sm:text-6xl">
                One Night. One Unforgettable Show.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-cream-muted">
                From afternoon production call checks to the final encore, follow the proposed
                evening progression inside SM Seaside Cebu Arena.
              </p>

              <div className="mt-8 rounded-sm border border-cream/12 bg-charcoal p-6">
                <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wider text-cream uppercase">
                  <Clock className="h-4 w-4 text-crimson-bright" />
                  <span>Proposed Schedule · Subject to Confirmation</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-cream-muted">
                  All call times, gate openings, and set lengths are proposed for planning and
                  remain subject to confirmation with artist management and venue operations.
                </p>
              </div>
            </div>
          </div>

          {/* Animated Scroll-Progress Vertical Timeline */}
          <div ref={timelineRef} className="relative pl-8 sm:pl-12 lg:col-span-7">
            {/* Base Unfilled Spine */}
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-[2px] bg-cream/12 sm:left-4"
            />
            {/* Live Scroll-Filling Crimson Spine */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY, transformOrigin: '50% 0%' }}
              className="absolute top-3 bottom-3 left-3 w-[2px] bg-crimson-bright sm:left-4"
            />

            <div className="space-y-8">
              {EVENT_PROGRAM.map((item, idx) => (
                <motion.div
                  key={item.time}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.04,
                    ease: EDITORIAL_EASE,
                  }}
                  className={`relative rounded-sm border p-4 transition-colors duration-200 sm:p-7 ${
                    item.isMainSet
                      ? 'border-crimson-bright bg-[#160A0C]'
                      : 'border-cream/12 bg-charcoal hover:border-cream/28'
                  }`}
                >
                  {/* Animated Node Marker */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.6, opacity: 0.4 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.35 }}
                    className={`absolute top-7 -left-[25px] h-3.5 w-3.5 rounded-full border-2 sm:-left-[37px] ${
                      item.isMainSet
                        ? 'border-cream bg-crimson-bright'
                        : 'border-crimson-bright bg-obsidian'
                    }`}
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span
                      className={`font-mono-tabular text-sm font-semibold tracking-wider ${
                        item.isMainSet ? 'text-crimson-bright' : 'text-cream'
                      }`}
                    >
                      {item.time}
                    </span>
                    {item.isMainSet && (
                      <span className="text-xs font-semibold tracking-[0.16em] text-crimson-bright uppercase">
                        Headliner Set · Proposed
                      </span>
                    )}
                  </div>

                  <h3 className="font-display mt-2 text-2xl font-bold text-cream uppercase sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream-muted">{item.detail}</p>

                  {/* Inner-Frame Parallax Vignette at Milestone Moments */}
                  {item.vignetteImage && (
                    <div className="mt-5 overflow-hidden rounded-sm border border-cream/10">
                      <ParallaxImage
                        src={item.vignetteImage}
                        alt={`${item.title} atmosphere`}
                        speed={9}
                        scaleRange={[1.14, 1.05]}
                        className="aspect-[16/9] w-full bg-obsidian sm:aspect-[16/7]"
                        imgClassName={`h-full w-full object-cover opacity-85 ${
                          item.isMainSet ? 'object-[50%_22%]' : ''
                        }`}
                      />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
