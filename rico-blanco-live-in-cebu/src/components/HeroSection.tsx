import { useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, Disc3, Ticket } from 'lucide-react';
import { motion, useTransform } from 'motion/react';
import { CONCERT_IMAGES } from '../data/concertData';
import { useParallaxSafe } from '../hooks/useParallaxSafe';
import { scrollToSelector } from '../utils/scroll';
import { EDITORIAL_EASE, useSmoothScrollProgress } from './Parallax';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [bgError, setBgError] = useState(false);
  const [smokeError, setSmokeError] = useState(false);
  const [stageSubjectError, setStageSubjectError] = useState(false);
  const { enableParallax } = useParallaxSafe();

  const smoothProgress = useSmoothScrollProgress(heroRef, [
    'start start',
    'end start',
  ]);

  // 4 Independent Spring-Smoothed Parallax Planes
  // Plane 1: Far arena stage backdrop (slow drift + gentle zoom)
  const layer1Y = useTransform(smoothProgress, [0, 1], ['0%', '18%']);
  const layer1Scale = useTransform(smoothProgress, [0, 1], [1.04, 1.15]);

  // Plane 2: Crimson atmospheric haze & stage beams (faster vertical + lateral drift)
  const layer2Y = useTransform(smoothProgress, [0, 1], ['-4%', '28%']);
  const layer2X = useTransform(smoothProgress, [0, 1], ['-3%', '4%']);

  // Plane 3: Architectural background watermark (horizontal counter-drift)
  const watermarkX = useTransform(smoothProgress, [0, 1], ['0%', '-12%']);
  const watermarkOpacity = useTransform(smoothProgress, [0, 0.85], [0.06, 0]);

  // Plane 4: Foreground typography & stage subject card (counter-drift + inner image depth)
  const textY = useTransform(smoothProgress, [0, 1], ['0%', '-8%']);
  const subjectY = useTransform(smoothProgress, [0, 1], ['0%', '-14%']);
  const subjectImgY = useTransform(smoothProgress, [0, 1], ['-4%', '8%']);
  const subjectImgScale = useTransform(smoothProgress, [0, 1], [1.08, 1.0]);
  const foregroundOpacity = useTransform(smoothProgress, [0, 0.88], [1, 0.12]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-obsidian pt-20 pb-8 sm:pt-24 sm:pb-10 md:pt-28 md:pb-12"
    >
      {/* PLANE 1: Background Concert Arena Image */}
      <motion.div
        style={enableParallax ? { y: layer1Y, scale: layer1Scale } : undefined}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        {!bgError ? (
          <img
            src={CONCERT_IMAGES.experienceRig}
            alt="Arena concert stage infrastructure bathed in deep red lighting"
            referrerPolicy="no-referrer"
            onError={() => setBgError(true)}
            className="h-full w-full object-cover object-center opacity-45"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#1C0609] via-obsidian to-charcoal" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/45 to-obsidian" />
      </motion.div>

      {/* PLANE 2: Atmospheric Lighting & Crimson Smoke */}
      <motion.div
        style={enableParallax ? { y: layer2Y, x: layer2X } : undefined}
        className="pointer-events-none absolute inset-0 z-10 will-change-transform"
      >
        {!smokeError && (
          <img
            src={CONCERT_IMAGES.stageSmokeCrimson}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setSmokeError(true)}
            className="h-full w-full object-cover opacity-55 mix-blend-screen"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/55 to-obsidian/75" />
      </motion.div>

      {/* PLANE 3: Oversized Parallax Watermark */}
      <motion.div
        aria-hidden="true"
        style={
          enableParallax
            ? { x: watermarkX, opacity: watermarkOpacity }
            : { opacity: 0.04 }
        }
        className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 select-none overflow-hidden will-change-transform"
      >
        <span className="font-display block whitespace-nowrap text-[18vw] font-bold tracking-tight text-cream uppercase leading-none">
          CEBU ARENA · LIVE
        </span>
      </motion.div>

      {/* Subtle Film Grain Overlay */}
      <div className="concert-grain pointer-events-none absolute inset-0 z-10 opacity-75" />

      {/* PLANE 4: Foreground Subject + Oversized Editorial Typography */}
      <div className="relative z-20 mx-auto my-auto w-full max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Oversized Display Typography Column */}
          <motion.div
            style={
              enableParallax
                ? { y: textY, opacity: foregroundOpacity }
                : undefined
            }
            className="will-change-transform lg:col-span-7"
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.2em] text-cream-muted uppercase"
            >
              <span className="text-cream">Golden Stage Events</span>
              <span aria-hidden="true" className="text-crimson-bright">
                ·
              </span>
              <span>Coming Soon</span>
              <span aria-hidden="true" className="text-crimson-bright">
                ·
              </span>
              <span>Proposed Concert</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
              className="font-display text-balance text-5xl font-bold tracking-tight text-cream uppercase leading-[0.88] sm:text-7xl md:text-8xl lg:text-[7.75rem]"
            >
              Rico
              <br />
              Blanco
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EDITORIAL_EASE }}
              className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1.5"
            >
              <span className="font-display text-2xl font-semibold tracking-[0.16em] text-crimson-bright uppercase sm:text-4xl">
                Live in Cebu
              </span>
              <span className="text-xs font-medium tracking-[0.16em] text-cream-muted uppercase">
                One Night · One Stage
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EDITORIAL_EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-cream-muted sm:text-lg"
            >
              An unforgettable vintage rock concert experience proposed for{' '}
              <span className="text-cream">SM Seaside Cebu Arena</span>. Artist participation,
              venue booking, date, and ticket availability are subject to official confirmation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: EDITORIAL_EASE }}
              className="mt-7 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSelector('#artist')}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm bg-crimson px-6 py-3 text-xs font-semibold tracking-[0.16em] text-cream uppercase transition-colors duration-150 hover:bg-crimson-bright whitespace-nowrap shrink-0 sm:w-auto sm:px-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
              >
                <span>Explore the Event</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSelector('#tickets')}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm border border-cream/25 bg-charcoal/80 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-cream uppercase transition-colors duration-150 hover:border-cream/65 hover:bg-charcoal-elevated whitespace-nowrap shrink-0 sm:w-auto sm:px-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
              >
                <Ticket className="h-4 w-4 text-crimson-bright" />
                <span>View Tickets</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Foreground Stage Subject Frame with Counter-Parallax Image */}
          <motion.div
            style={
              enableParallax
                ? { y: subjectY, opacity: foregroundOpacity }
                : undefined
            }
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.14, ease: EDITORIAL_EASE }}
            className="will-change-transform lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-sm border border-cream/12 bg-gradient-to-b from-[#1E090C] via-[#12080A] to-obsidian shadow-2xl shadow-black/60">
              {/* Atmospheric crimson spotlight & stage haze behind the artist cutout */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(198,40,53,0.42),rgba(143,16,27,0.14)_48%,transparent_75%)]"
              />
              {!smokeError && (
                <img
                  src={CONCERT_IMAGES.stageSmokeCrimson}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-screen"
                />
              )}
              <div className="relative aspect-[4/5] max-h-[520px] w-full overflow-hidden lg:max-h-none">
                {!stageSubjectError ? (
                  <motion.img
                    style={
                      enableParallax
                        ? { y: subjectImgY, scale: subjectImgScale }
                        : undefined
                    }
                    src={CONCERT_IMAGES.heroArtist}
                    alt="Rico Blanco Live in Cebu featured artist portrait"
                    referrerPolicy="no-referrer"
                    onError={() => setStageSubjectError(true)}
                    className="h-full w-full object-contain object-bottom px-2 pt-5 drop-shadow-[0_18px_36px_rgba(0,0,0,0.85)] will-change-transform"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-charcoal">
                    <Disc3 className="h-16 w-16 text-crimson" />
                  </div>
                )}
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:gap-4 sm:p-5">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.18em] text-crimson-bright uppercase">
                    Featured Headliner
                  </p>
                  <p className="mt-1 text-sm font-medium text-cream">
                    Vintage Rock Arena Experience · 10,000 Guests
                  </p>
                </div>
                <span className="font-mono-tabular text-xs text-cream-muted">CEBU</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator & Transition Strip */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 border-t border-cream/10 px-4 pt-4 sm:gap-6 sm:px-6 sm:pt-5">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-cream-muted">
          <span>
            Proposed Venue:{' '}
            <strong className="font-medium text-cream">SM Seaside Cebu Arena</strong>
          </span>
          <span className="hidden sm:inline">
            Event Sponsor:{' '}
            <strong className="font-medium text-cream">Erma Tan</strong>
          </span>
          <span className="hidden md:inline">
            Artist Stay (Proposed):{' '}
            <strong className="font-medium text-cream">NUSTAR Hotel Cebu</strong>
          </span>
        </div>

        <button
          type="button"
          onClick={() => scrollToSelector('#artist')}
          className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-cream uppercase transition-colors hover:text-crimson-bright whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
        >
          <span>Scroll</span>
          <motion.span
            animate={enableParallax ? { y: [0, 4, 0] } : undefined}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-3.5 w-3.5 text-crimson-bright" />
          </motion.span>
        </button>
      </div>
    </section>
  );
}
