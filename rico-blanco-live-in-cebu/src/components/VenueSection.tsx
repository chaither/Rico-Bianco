import { useRef, useState } from 'react';
import { Compass, ExternalLink, Hotel, MapPin, Navigation } from 'lucide-react';
import { motion, useTransform } from 'motion/react';
import { CONCERT_IMAGES, VENUE_ROUTES } from '../data/concertData';
import { useParallaxSafe } from '../hooks/useParallaxSafe';
import {
  EDITORIAL_EASE,
  ParallaxFloat,
  ParallaxImage,
  useSmoothScrollProgress,
} from './Parallax';

const ROUTE_PATHS: Record<'srp-north' | 'cclex' | 'srp-south', string> = {
  'srp-north': 'M 210 20 L 250 140 L 285 225',
  cclex: 'M 705 245 L 445 225 L 340 205 L 285 225',
  'srp-south': 'M 265 390 L 285 225',
};

export default function VenueSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [selectedRouteId, setSelectedRouteId] = useState(VENUE_ROUTES[0].id);
  const { enableParallax } = useParallaxSafe();

  const headerProgress = useSmoothScrollProgress(headerRef);
  const titleY = useTransform(headerProgress, [0, 1], ['18px', '-18px']);

  const activeRoute =
    VENUE_ROUTES.find((r) => r.id === selectedRouteId) ?? VENUE_ROUTES[0];

  return (
    <section id="venue" className="border-t border-cream/10 bg-charcoal">
      {/* Immersive Photographic Venue Header with Spring Parallax */}
      <div
        ref={headerRef}
        className="relative flex min-h-[44svh] items-end overflow-hidden border-b border-cream/10 bg-obsidian py-12 sm:py-16 md:min-h-[56vh] lg:py-24"
      >
        <div className="pointer-events-none absolute inset-0 z-0">
          <ParallaxImage
            src={CONCERT_IMAGES.experienceRig}
            alt="Proposed arena venue interior lighting and seating configuration"
            speed={11}
            scaleRange={[1.14, 1.04]}
            className="h-full w-full"
            imgClassName="h-full w-full object-cover opacity-45"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-charcoal via-obsidian/65 to-obsidian/80" />

        <div className="relative z-20 mx-auto flex w-full max-w-[1280px] flex-col justify-between gap-6 px-4 sm:gap-8 sm:px-6 md:flex-row md:items-end">
          <motion.div
            style={enableParallax ? { y: titleY } : undefined}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="will-change-transform"
          >
            <p className="text-xs font-medium tracking-[0.2em] text-crimson-bright uppercase">
              05 · Proposed Venue &amp; Destination
            </p>
            <h2 className="font-display mt-3 text-balance text-4xl font-bold tracking-tight text-cream uppercase leading-[0.94] sm:text-6xl lg:text-7xl">
              SM Seaside Cebu Arena.
            </h2>
            <p className="mt-3 text-base text-cream-muted sm:text-lg">
              South Road Properties (SRP), Cebu City ·{' '}
              <span className="text-cream">Proposed Venue Pending Confirmation</span>
            </p>
          </motion.div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=SM+Seaside+City+Cebu+South+Road+Properties"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 self-start rounded-sm bg-crimson px-6 py-3 text-xs font-semibold tracking-[0.16em] text-cream uppercase transition-colors hover:bg-crimson-bright whitespace-nowrap shrink-0 sm:w-auto md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
          >
            <span>Get Directions</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Location Map & Approach Routes */}
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive SRP Schematic Map */}
          <ParallaxFloat offset={18} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="flex h-full flex-col justify-between overflow-hidden rounded-sm border border-cream/12 bg-obsidian"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream/10 px-4 py-3.5 sm:gap-3 sm:px-6 sm:py-4">
                <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-cream uppercase">
                  <Compass className="h-4 w-4 text-crimson-bright" />
                  <span>South Road Properties · Cebu City Approach</span>
                </div>
                <span className="font-mono-tabular text-xs text-cream-muted">
                  10.2817° N, 123.8810° E
                </span>
              </div>

              <div className="relative flex-1 p-3 sm:p-6">
                <svg
                  viewBox="0 0 720 400"
                  className="aspect-[9/5] h-auto w-full rounded-sm bg-[#0A0A0A] lg:h-full lg:min-h-[300px]"
                  role="img"
                  aria-label="Schematic approach map showing SM Seaside Cebu Arena and NUSTAR Hotel Cebu along South Road Properties"
                >
                  <rect x="0" y="0" width="720" height="400" fill="#090909" />
                  <path
                    d="M 470 0 L 720 0 L 720 400 L 420 400 C 445 310 490 245 470 155 C 455 90 465 40 470 0 Z"
                    fill="#101216"
                  />
                  <text
                    x="575"
                    y="110"
                    fill="#525862"
                    fontSize="11"
                    letterSpacing="3"
                    textAnchor="middle"
                  >
                    CEBU STRAIT
                  </text>

                  <g stroke="#F5F1EA" strokeOpacity="0.05" strokeWidth="1">
                    <line x1="0" y1="80" x2="720" y2="80" />
                    <line x1="0" y1="160" x2="720" y2="160" />
                    <line x1="0" y1="240" x2="720" y2="240" />
                    <line x1="0" y1="320" x2="720" y2="320" />
                    <line x1="144" y1="0" x2="144" y2="400" />
                    <line x1="288" y1="0" x2="288" y2="400" />
                    <line x1="432" y1="0" x2="432" y2="400" />
                    <line x1="576" y1="0" x2="576" y2="400" />
                  </g>

                  <path
                    d="M 210 20 L 250 140 L 285 240 L 265 390"
                    fill="none"
                    stroke="#333333"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 335 20 L 340 165 L 330 280 L 285 390"
                    fill="none"
                    stroke="#262626"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 705 245 L 445 225 L 340 205 L 285 225"
                    fill="none"
                    stroke="#333333"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />

                  {/* Animated Active Approach Route */}
                  <motion.path
                    key={activeRoute.pathId}
                    d={ROUTE_PATHS[activeRoute.pathId]}
                    fill="none"
                    stroke="#C62835"
                    strokeWidth="4.5"
                    strokeDasharray="8 5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.4 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
                  />

                  <g>
                    <circle cx="210" cy="24" r="5" fill="#F5F1EA" fillOpacity="0.65" />
                    <text x="224" y="28" fill="#A5A5A5" fontSize="11">
                      Cebu City Center / CSCR Tunnel
                    </text>
                  </g>
                  <g>
                    <circle cx="690" cy="244" r="5" fill="#F5F1EA" fillOpacity="0.65" />
                    <text x="678" y="266" fill="#A5A5A5" fontSize="11" textAnchor="end">
                      CCLEX · Mactan Airport
                    </text>
                  </g>
                  <g>
                    <circle cx="265" cy="382" r="5" fill="#F5F1EA" fillOpacity="0.65" />
                    <text x="280" y="384" fill="#A5A5A5" fontSize="11">
                      Talisay / South Coastal Rd
                    </text>
                  </g>

                  <g>
                    <rect
                      x="365"
                      y="122"
                      width="116"
                      height="36"
                      rx="2"
                      fill="#141414"
                      stroke="#F5F1EA"
                      strokeOpacity="0.25"
                    />
                    <circle cx="381" cy="140" r="4" fill="#A5A5A5" />
                    <text x="392" y="138" fill="#F5F1EA" fontSize="10.5" fontWeight="600">
                      NUSTAR HOTEL
                    </text>
                    <text x="392" y="150" fill="#A5A5A5" fontSize="9">
                      Proposed Artist Stay
                    </text>
                  </g>

                  <g>
                    <circle cx="285" cy="225" r="24" fill="#8F101B" fillOpacity="0.28" />
                    <circle
                      cx="285"
                      cy="225"
                      r="10"
                      fill="#C62835"
                      stroke="#F5F1EA"
                      strokeWidth="2"
                    />
                    <rect
                      x="86"
                      y="196"
                      width="174"
                      height="56"
                      rx="2"
                      fill="#15090B"
                      stroke="#C62835"
                      strokeWidth="1.2"
                    />
                    <text x="98" y="216" fill="#F5F1EA" fontSize="12" fontWeight="700">
                      SM SEASIDE CEBU ARENA
                    </text>
                    <text x="98" y="231" fill="#A5A5A5" fontSize="10">
                      South Road Properties
                    </text>
                    <text x="98" y="244" fill="#C62835" fontSize="9.5" fontWeight="600">
                      PROPOSED CONCERT VENUE
                    </text>
                  </g>
                </svg>
              </div>

              <div className="border-t border-cream/10 bg-[#0A0A0A] px-4 py-3.5 text-xs text-cream-muted sm:px-6 sm:py-4">
                Venue &amp; hospitality details are proposed planning targets and do not imply a
                confirmed booking.
              </div>
            </motion.div>
          </ParallaxFloat>

          {/* Details & Directions Selector (Counter-Drift) */}
          <ParallaxFloat offset={-14} className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
              className="flex h-full flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="rounded-sm border border-cream/12 bg-obsidian p-4 sm:p-6">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-crimson-bright" />
                    <div>
                      <p className="text-xs font-medium tracking-wider text-crimson-bright uppercase">
                        Proposed Venue · Unconfirmed
                      </p>
                      <h3 className="font-display mt-1.5 text-2xl font-bold text-cream uppercase">
                        SM Seaside Cebu Arena
                      </h3>
                      <p className="mt-1 text-sm text-cream-muted">
                        South Road Properties, Cebu City, Philippines
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-sm border border-cream/12 bg-obsidian p-4 sm:p-6">
                  <div className="flex items-start gap-3.5">
                    <Hotel className="mt-0.5 h-5 w-5 shrink-0 text-cream-muted" />
                    <div>
                      <p className="text-xs font-medium tracking-wider text-cream-muted uppercase">
                        Proposed Artist Accommodation
                      </p>
                      <h4 className="font-display mt-1 text-xl font-semibold text-cream uppercase">
                        NUSTAR Hotel Cebu
                      </h4>
                      <p className="mt-1 text-sm text-cream-muted">
                        Coastal hospitality corridor adjacent to the proposed SRP venue site.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-sm border border-cream/12 bg-obsidian p-4 sm:p-6">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-cream uppercase">
                  <Navigation className="h-4 w-4 text-crimson-bright" />
                  <span>Approach Routes</span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {VENUE_ROUTES.map((route) => {
                    const active = route.id === selectedRouteId;
                    return (
                      <button
                        key={route.id}
                        type="button"
                        onClick={() => setSelectedRouteId(route.id)}
                        className={`min-h-[44px] rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap sm:min-h-[36px] sm:px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright ${
                          active
                            ? 'border-crimson-bright bg-crimson text-cream'
                            : 'border-cream/15 bg-charcoal text-cream-muted hover:border-cream/35 hover:text-cream'
                        }`}
                      >
                        {route.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 border-t border-cream/10 pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-cream-muted">{activeRoute.origin}</span>
                    <span className="font-mono-tabular font-medium text-cream">
                      {activeRoute.estimatedTime} · {activeRoute.distance}
                    </span>
                  </div>
                  <ol className="mt-3 space-y-2.5 text-sm text-cream-muted">
                    {activeRoute.steps.map((step, i) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <span className="font-mono-tabular text-xs font-semibold text-crimson-bright">
                          0{i + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </motion.div>
          </ParallaxFloat>
        </div>
      </div>
    </section>
  );
}
